import { cn } from "@/lib/utils";
import type { Project } from "@/lib/content";

/**
 * Case-study artwork generated from the project's accent pair.
 *
 * Deliberately asset-free: every card renders a distinct UI composition in
 * SVG/CSS, so the grid loads fast and never shows a broken image.
 */
export function ProjectVisual({
  kind,
  accent,
  className,
}: {
  kind: Project["visual"];
  accent: [string, string];
  className?: string;
}) {
  const [from, to] = accent;

  return (
    <div
      className={cn("relative h-full w-full overflow-hidden", className)}
      style={{
        background: `radial-gradient(120% 130% at 8% 0%, ${from}40 0%, transparent 58%), radial-gradient(110% 120% at 92% 100%, ${to}45 0%, transparent 60%)`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      <div className="absolute inset-0 p-5 sm:p-6">
        {kind === "dashboard" && <DashboardArt from={from} to={to} />}
        {kind === "invoice" && <InvoiceArt from={from} to={to} />}
        {kind === "calendar" && <CalendarArt from={from} to={to} />}
        {kind === "commerce" && <CommerceArt from={from} to={to} />}
        {kind === "mesh" && <MeshArt from={from} to={to} />}
        {kind === "app" && <AppArt from={from} to={to} />}
        {kind === "booking" && <BookingArt from={from} to={to} />}
      </div>
    </div>
  );
}

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="glass-strong flex h-full flex-col gap-3 rounded-2xl p-4 shadow-2xl">
      <div className="flex items-center gap-1.5">
        <span className="size-2 rounded-full bg-rose-400/70" />
        <span className="size-2 rounded-full bg-amber-400/70" />
        <span className="size-2 rounded-full bg-emerald-400/70" />
        <span className="text-fg/60 ml-2 truncate text-[0.6rem] tracking-wider uppercase">{label}</span>
      </div>
      {children}
    </div>
  );
}

/** Recharge and dues overview — for DHT. */
function DashboardArt({ from, to }: { from: string; to: string }) {
  const bars = [46, 68, 34, 82, 58, 74, 40];
  return (
    <Frame label="Recharge & dues">
      <div className="flex flex-1 items-end gap-1.5">
        {bars.map((height, index) => (
          <span
            key={index}
            className="flex-1 rounded-t-[3px]"
            style={{
              height: `${height}%`,
              background: `linear-gradient(180deg, ${index % 2 ? to : from}, transparent)`,
              opacity: 0.55 + index * 0.05,
            }}
          />
        ))}
      </div>
      <div className="glass flex items-center justify-between rounded-lg px-2 py-1.5">
        <span className="text-fg/70 text-[0.55rem] font-medium">Today · 34 recharges</span>
        <span className="text-[0.55rem] font-semibold" style={{ color: to }}>
          ₹8,420
        </span>
      </div>
    </Frame>
  );
}

/** Online store grid — for Balaji Crackers. */
function CommerceArt({ from, to }: { from: string; to: string }) {
  return (
    <Frame label="Storefront">
      <div className="grid flex-1 grid-cols-3 gap-2.5">
        {[from, to, from].map((color, index) => (
          <div key={index} className="flex flex-col gap-2 rounded-xl bg-white/5 p-2">
            <div
              className="h-10 rounded-lg"
              style={{ background: `linear-gradient(135deg, ${color}aa, transparent)` }}
            />
            <span className="h-1.5 w-3/4 rounded-full bg-white/25" />
            <span className="bg-fg/40 h-1.5 w-1/3 rounded-full" />
            <span
              className="mt-auto rounded-full px-1.5 py-0.5 text-[0.5rem] font-semibold text-white"
              style={{ background: color }}
            >
              In stock
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/** Bill with line items, tax split and a paid stamp — for SRM Electronics. */
function InvoiceArt({ from, to }: { from: string; to: string }) {
  const lines = [
    { label: "Counter sale · 4 items", value: "₹4,860" },
    { label: "Delivery & fitting", value: "₹340" },
    { label: "Service AMC renewal", value: "₹1,200" },
  ];
  return (
    <Frame label="Tax invoice">
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1.5">
            <span className="h-1.5 w-16 rounded-full bg-white/30" />
            <span className="h-1.5 w-10 rounded-full bg-white/20" />
          </div>
          <span
            className="rounded-full px-2 py-0.5 text-[0.5rem] font-bold tracking-wider text-white"
            style={{ background: `linear-gradient(120deg, ${from}, ${to})` }}
          >
            PAID
          </span>
        </div>
        <div className="flex flex-col gap-1.5">
          {lines.map((line) => (
            <div
              key={line.label}
              className="flex items-center justify-between gap-2 rounded-lg bg-white/5 px-2 py-1.5"
            >
              <span className="text-fg/70 truncate text-[0.55rem] font-medium">{line.label}</span>
              <span className="text-fg/85 shrink-0 text-[0.55rem] font-semibold tabular-nums">
                {line.value}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-baseline justify-between gap-2 border-t border-white/10 pt-2">
          <span className="text-fg/55 text-[0.55rem] tabular-nums">GST 18% included</span>
          <span className="flex items-baseline gap-1.5 text-[0.6rem] font-bold tabular-nums">
            <span className="text-fg/60 text-[0.5rem] font-medium tracking-wider uppercase">Total</span>
            <span style={{ color: from }}>₹7,552</span>
          </span>
        </div>
      </div>
    </Frame>
  );
}

/** Week grid of booked orders — for Super Cakes. */
function CalendarArt({ from, to }: { from: string; to: string }) {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const booked = new Set([2, 3, 6, 9, 10, 13, 17, 18, 21, 24, 27]);
  return (
    <Frame label="Order calendar">
      <div className="flex flex-1 flex-col gap-2">
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => (
            <span
              key={`${day}-${index}`}
              className="text-fg/45 text-center text-[0.5rem] font-semibold"
            >
              {day}
            </span>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-7 grid-rows-4 gap-1">
          {Array.from({ length: 28 }).map((_, index) => {
            const isBooked = booked.has(index);
            return (
              <span
                key={index}
                className="rounded-[4px]"
                style={{
                  background: isBooked
                    ? `linear-gradient(135deg, ${index % 3 ? from : to}, ${to}80)`
                    : "rgba(255,255,255,0.06)",
                }}
              />
            );
          })}
        </div>
        <div className="glass flex items-center justify-between gap-2 rounded-lg px-2 py-1.5">
          <span className="text-fg/70 text-[0.55rem] font-medium">Today · 11 orders</span>
          <span className="text-[0.55rem] font-semibold" style={{ color: to }}>
            Advance paid
          </span>
        </div>
      </div>
    </Frame>
  );
}

/** Job card flow — for Royal. */
function MeshArt({ from, to }: { from: string; to: string }) {
  const cols = 6;
  const rows = 4;
  return (
    <Frame label="Job cards">
      <div className="relative flex flex-1 overflow-hidden rounded-xl bg-black/20">
        <svg viewBox="0 0 180 90" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id={`mesh-${from.slice(1)}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={from} stopOpacity="0.9" />
              <stop offset="100%" stopColor={to} stopOpacity="0.35" />
            </linearGradient>
          </defs>
          {Array.from({ length: rows }).map((_, row) =>
            Array.from({ length: cols - 1 }).map((__, col) => (
              <line
                key={`h-${row}-${col}`}
                x1={(col + 1) * 30 - 14}
                y1={(row + 1) * 18 - 9}
                x2={(col + 2) * 30 - 14}
                y2={(row + 1) * 18 - 9}
                stroke={`url(#mesh-${from.slice(1)})`}
                strokeWidth="1"
              />
            )),
          )}
          {Array.from({ length: rows }).map((_, row) =>
            Array.from({ length: cols }).map((__, col) => (
              <circle
                key={`d-${row}-${col}`}
                cx={(col + 1) * 30 - 14}
                cy={(row + 1) * 18 - 9}
                r="2.4"
                fill={row === 1 && col === 4 ? to : from}
                opacity={0.55 + (row + col) * 0.06}
              />
            )),
          )}
        </svg>
      </div>
    </Frame>
  );
}

/** Menswear stock rows — for Genziio. */
function AppArt({ from, to }: { from: string; to: string }) {
  return (
    <Frame label="Stock & billing">
      <div className="flex flex-1 flex-col gap-2">
        {[
          { label: "Shirt · M · Blue", value: "14" },
          { label: "Shirt · L · White", value: "9" },
          { label: "Trousers · 32", value: "6" },
        ].map((row, index) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5"
            style={{ background: index === 1 ? `${from}33` : "rgba(255,255,255,0.05)" }}
          >
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded-md" style={{ background: index % 2 ? to : from }} />
              <span className="text-fg/75 text-[0.55rem] font-medium">{row.label}</span>
            </span>
            <span className="text-fg/85 text-[0.55rem] font-semibold tabular-nums">{row.value} left</span>
          </div>
        ))}
        <div className="mt-auto flex items-center justify-between rounded-lg border-t border-white/10 pt-2">
          <span className="text-fg/60 text-[0.55rem]">Today&apos;s sales</span>
          <span className="text-[0.55rem] font-semibold" style={{ color: to }}>
            ₹18,250
          </span>
        </div>
      </div>
    </Frame>
  );
}

/** Day schedule with booked slots — for Mayov spa. */
function BookingArt({ from, to }: { from: string; to: string }) {
  const slots = [
    { time: "10:00", name: "Full body massage", staff: "Anita", status: "Done" },
    { time: "11:30", name: "Head massage", staff: "Priya", status: "In chair" },
    { time: "01:00", name: "Facial · gold", staff: "Anita", status: "Booked" },
    { time: "03:30", name: "Hair spa", staff: "Kavya", status: "Booked" },
  ];
  return (
    <Frame label="Appointments">
      <div className="flex flex-1 flex-col gap-1.5">
        {slots.map((slot, index) => (
          <div
            key={slot.time}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5"
            style={{
              background: index === 1 ? `${from}30` : "rgba(255,255,255,0.05)",
              border: index === 1 ? `1px solid ${from}66` : "1px solid transparent",
            }}
          >
            <span className="text-[0.55rem] font-bold tabular-nums" style={{ color: from }}>
              {slot.time}
            </span>
            <span className="flex min-w-0 flex-1 flex-col leading-tight">
              <span className="text-fg/80 truncate text-[0.55rem] font-medium">{slot.name}</span>
              <span className="text-fg/50 text-[0.5rem]">{slot.staff}</span>
            </span>
            <span
              className="shrink-0 rounded-full px-1.5 py-0.5 text-[0.45rem] font-bold text-white"
              style={{ background: index === 0 ? `${to}aa` : `linear-gradient(120deg, ${from}, ${to})` }}
            >
              {slot.status}
            </span>
          </div>
        ))}
      </div>
      <div className="text-fg/60 flex items-center justify-between text-[0.5rem]">
        <span>Staff on duty · 4</span>
        <span>Today · 9 bookings</span>
      </div>
    </Frame>
  );
}
