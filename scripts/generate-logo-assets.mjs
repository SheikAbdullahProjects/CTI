/**
 * One-off asset generator: builds site logo assets from the client's source PNG.
 *
 * Two source flavours are handled automatically:
 *
 *  - true alpha (colorType 6 with real transparency) — used as-is;
 *  - flat RGB/RGBA with the transparency checkerboard BAKED IN — the light
 *    checker pixels are keyed out and the cutout edge feathered.
 *
 * Feathering only runs for the second case: on an already-clean cutout it would
 * paint a 1px ghost ring from the colour of fully transparent pixels. Then it emits:
 *
 *   public/brand/cloudive-mark.png      transparent brand mark, 512x512
 *   public/brand/cloudive-icon-192.png  PWA icon
 *   public/brand/cloudive-icon-512.png  PWA icon
 *   app/icon.png                        favicon (Next auto-wires <link rel="icon">)
 *   app/apple-icon.png                  iOS home-screen icon
 *   app/opengraph-image.png             OG social card
 *   app/twitter-image.png               Twitter card (same art as OG)
 *
 * Usage:  node scripts/generate-logo-assets.mjs "C:\path\to\source.png"
 *
 * No external dependencies - hand-rolled PNG decode/encode so the script runs
 * without sharp installed. Regenerate only if the client sends new art.
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const srcPath = process.argv[2];
if (!srcPath || !fs.existsSync(srcPath)) {
  console.error("Usage: node scripts/generate-logo-assets.mjs <source-png-path>");
  process.exit(1);
}
const buf = fs.readFileSync(srcPath);

// ---------------------------------------------------------------------------
// Minimal PNG decoder (8-bit RGB/RGBA, non-interlaced)
// ---------------------------------------------------------------------------
let width = 0;
let height = 0;
let colorType = 0;
const idatChunks = [];
{
  let pos = 8;
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString("ascii", pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      colorType = data[9];
    } else if (type === "IDAT") {
      idatChunks.push(data);
    } else if (type === "IEND") {
      break;
    }
    pos += 12 + len;
  }
}
if (!width || (colorType !== 2 && colorType !== 6)) {
  console.error(`Unsupported PNG (colorType ${colorType}). Need 8-bit RGB or RGBA.`);
  process.exit(1);
}
const channels = colorType === 6 ? 4 : 3;
const raw = zlib.inflateSync(Buffer.concat(idatChunks));
const stride = width * channels;

// Un-filter scanlines into an RGBA pixel buffer.
const pixels = Buffer.alloc(width * height * 4);
{
  const prev = Buffer.alloc(stride);
  const cur = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    raw.copy(cur, 0, y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? cur[x - channels] : 0;
      const b = prev[x];
      const c = x >= channels ? prev[x - channels] : 0;
      let v = cur[x];
      if (filter === 1) v = (v + a) & 0xff;
      else if (filter === 2) v = (v + b) & 0xff;
      else if (filter === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff;
      }
      cur[x] = v;
    }
    for (let x = 0; x < width; x++) {
      const s = x * channels;
      const d = (y * width + x) * 4;
      pixels[d] = cur[s];
      pixels[d + 1] = cur[s + 1];
      pixels[d + 2] = cur[s + 2];
      pixels[d + 3] = channels === 4 ? cur[s + 3] : 255;
    }
    cur.copy(prev);
  }
}

// ---------------------------------------------------------------------------
// Decide whether the background is baked in or already transparent.
// A genuinely cut-out source has a large share of fully transparent pixels.
// ---------------------------------------------------------------------------
let transparentPixels = 0;
if (channels === 4) {
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] < 250) transparentPixels++;
}
const totalPixels = width * height;
const sourceHasAlpha = transparentPixels / totalPixels > 0.05;
console.log(
  sourceHasAlpha
    ? `source already has an alpha channel (${((transparentPixels / totalPixels) * 100).toFixed(
        1,
      )}% transparent) — no keying needed`
    : "source is flat — keying out the baked-in checkerboard",
);

if (!sourceHasAlpha) {
  // Key out the baked-in checkerboard: light gray/white pixels become transparent.
  // Checker squares are ~#ffffff and ~#e5e5e5; the artwork is saturated blue, so
  // a low-saturation + high-lightness key cleanly separates them.
  const isChecker = (r, g, b) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max; // 0 = pure gray/white
    return sat < 0.16 && max > 205;
  };
  let keyed = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (isChecker(pixels[i], pixels[i + 1], pixels[i + 2])) {
      pixels[i + 3] = 0;
      keyed++;
    }
  }
  console.log(`keyed ${((keyed / totalPixels) * 100).toFixed(1)}% checkerboard pixels`);

  // Feather the cutout: semi-transparent rim on pixels bordering transparency
  // kills the hard white halo when the mark sits on dark surfaces.
  {
    const w = width;
    const h = height;
    const alpha = new Uint8Array(w * h);
    for (let i = 0, p = 3; i < alpha.length; i++, p += 4) alpha[i] = pixels[p];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (alpha[i] > 0) continue;
        const sum =
          alpha[i - 1] + alpha[i + 1] + alpha[i - w] + alpha[i + w];
        const avg = sum / 4;
        if (avg > 60) pixels[i * 4 + 3] = Math.round(avg * 0.55);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Minimal PNG encoder (RGBA, filter 0) + box resampler / trim / pad helpers
// ---------------------------------------------------------------------------
function crc32(data) {
  let c = ~0;
  for (let i = 0; i < data.length; i++) {
    c ^= data[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "ascii");
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
function encodePng(rgba, w, h) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const body = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    body[y * (w * 4 + 1)] = 0;
    rgba.copy(body, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(body, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
/** Box-filter resize. Returns { rgba, w, h }. */
function resize(rgba, sw, sh, tw, th) {
  const out = Buffer.alloc(tw * th * 4);
  for (let ty = 0; ty < th; ty++) {
    const y0 = Math.floor((ty * sh) / th);
    const y1 = Math.max(y0 + 1, Math.floor(((ty + 1) * sh) / th));
    for (let tx = 0; tx < tw; tx++) {
      const x0 = Math.floor((tx * sw) / tw);
      const x1 = Math.max(x0 + 1, Math.floor(((tx + 1) * sw) / tw));
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let sy = y0; sy < y1 && sy < sh; sy++) {
        for (let sx = x0; sx < x1 && sx < sw; sx++) {
          const i = (sy * sw + sx) * 4;
          const wgt = rgba[i + 3] / 255; // premultiplied accumulate
          r += rgba[i] * wgt;
          g += rgba[i + 1] * wgt;
          b += rgba[i + 2] * wgt;
          a += rgba[i + 3];
          n++;
        }
      }
      const o = (ty * tw + tx) * 4;
      const aAvg = a / n;
      if (aAvg > 0) {
        out[o] = Math.round(r / (a / 255));
        out[o + 1] = Math.round(g / (a / 255));
        out[o + 2] = Math.round(b / (a / 255));
      }
      out[o + 3] = Math.round(aAvg);
    }
  }
  return { rgba: out, w: tw, h: th };
}
/** Crop to the mark's bounding box (+1px feather padding). */
function trim(rgba, w, h) {
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (rgba[(y * w + x) * 4 + 3] > 16) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  minX = Math.max(0, minX - 1);
  minY = Math.max(0, minY - 1);
  maxX = Math.min(w - 1, maxX + 1);
  maxY = Math.min(h - 1, maxY + 1);
  const tw = maxX - minX + 1;
  const th = maxY - minY + 1;
  const out = Buffer.alloc(tw * th * 4);
  for (let y = 0; y < th; y++) {
    rgba.copy(out, y * tw * 4, ((minY + y) * w + minX) * 4, ((minY + y) * w + minX + tw) * 4);
  }
  return { rgba: out, w: tw, h: th };
}
/** Trimmed mark scaled to `ratio` of the square canvas, centred. */
function padSquare(rgba, w, h, size, ratio = 0.92) {
  // Scale the longest side to `ratio` of the canvas, preserving aspect ratio.
  const longest = Math.max(w, h);
  const tw = Math.max(1, Math.round((w / longest) * size * ratio));
  const th = Math.max(1, Math.round((h / longest) * size * ratio));
  const s = resize(rgba, w, h, tw, th);
  const out = Buffer.alloc(size * size * 4);
  const ox = Math.floor((size - s.w) / 2);
  const oy = Math.floor((size - s.h) / 2);
  for (let y = 0; y < s.h; y++) {
    s.rgba.copy(out, ((oy + y) * size + ox) * 4, y * s.w * 4, (y + 1) * s.w * 4);
  }
  return out;
}

const trimmed = trim(pixels, width, height);
console.log(`mark bounding box: ${trimmed.w}x${trimmed.h}`);

// ---------------------------------------------------------------------------
// Emit assets
// ---------------------------------------------------------------------------
const write = (p, data) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, data);
  console.log("wrote", p, `${(data.length / 1024).toFixed(1)} kB`);
};

write("public/brand/cloudive-mark.png", encodePng(padSquare(trimmed.rgba, trimmed.w, trimmed.h, 512), 512, 512));
write("public/brand/cloudive-icon-192.png", encodePng(padSquare(trimmed.rgba, trimmed.w, trimmed.h, 192), 192, 192));
write("public/brand/cloudive-icon-512.png", encodePng(padSquare(trimmed.rgba, trimmed.w, trimmed.h, 512), 512, 512));
write("app/icon.png", encodePng(padSquare(trimmed.rgba, trimmed.w, trimmed.h, 64, 1), 64, 64));
write("app/apple-icon.png", encodePng(padSquare(trimmed.rgba, trimmed.w, trimmed.h, 180, 1), 180, 180));

// Open Graph / Twitter social card: mark centred on the dark brand background.
// Next serves app/opengraph-image.png as og:image and twitter:image automatically.
{
  const w = 1200;
  const h = 630;
  const card = Buffer.alloc(w * h * 4);
  // Vertical gradient #0a1228 -> #04060e, echoing the site's dark theme.
  for (let y = 0; y < h; y++) {
    const t = y / (h - 1);
    const r = Math.round(0x0a + (0x04 - 0x0a) * t);
    const g = Math.round(0x12 + (0x06 - 0x12) * t);
    const b = Math.round(0x28 + (0x0e - 0x28) * t);
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 4;
      card[o] = r;
      card[o + 1] = g;
      card[o + 2] = b;
      card[o + 3] = 255;
    }
  }
  const markSize = 380;
  const mark = resize(trimmed.rgba, trimmed.w, trimmed.h, Math.round((trimmed.w / Math.max(trimmed.w, trimmed.h)) * markSize), Math.round((trimmed.h / Math.max(trimmed.w, trimmed.h)) * markSize));
  const ox = Math.floor((w - mark.w) / 2);
  const oy = Math.floor((h - mark.h) / 2);
  for (let y = 0; y < mark.h; y++) {
    for (let x = 0; x < mark.w; x++) {
      const s = (y * mark.w + x) * 4;
      const a = mark.rgba[s + 3] / 255;
      if (a === 0) continue;
      const o = ((oy + y) * w + ox + x) * 4;
      for (let c = 0; c < 3; c++) {
        card[o + c] = Math.round(mark.rgba[s + c] * a + card[o + c] * (1 - a));
      }
      card[o + 3] = 255;
    }
  }
  const cardPng = encodePng(card, w, h);
  write("app/opengraph-image.png", cardPng);
  write("app/twitter-image.png", cardPng);
}

console.log("\nAll assets generated.");
