import type { SVGProps } from "react";
import { company } from "@/lib/content";

/**
 * Brand glyphs drawn inline.
 * Lucide v1 removed brand marks, so these live here as tiny monochrome paths
 * that inherit `currentColor` and need no extra dependency.
 */

const base = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
  focusable: "false",
} as const;

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C19.9 8.65 21 10.6 21 13.6V21h-4v-6.6c0-1.57-.56-2.64-1.96-2.64-1.07 0-1.7.72-1.98 1.42-.1.25-.12.6-.12.95V21H9V9Z" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M17.53 3h3.2l-6.99 7.99L22 21h-6.3l-4.93-6.44L5.1 21H1.9l7.47-8.54L2 3h6.45l4.46 5.9L17.53 3Zm-1.12 16h1.77L7.7 4.9H5.8L16.41 19Z" />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.1.39-2 1.03-2.71-.1-.25-.45-1.28.1-2.67 0 0 .84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.39.2 2.42.1 2.67.64.71 1.03 1.61 1.03 2.71 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function DribbbleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.6 4.6a8.3 8.3 0 0 1 1.9 5.1c-.3-.06-3.3-.67-6.3-.3a37 37 0 0 0-.82-1.79c3.3-1.35 4.8-3.28 5.2-3.8ZM12 3.6c2 0 3.8.75 5.2 2-.35.5-1.7 2.3-4.9 3.5A43 43 0 0 0 9 4.1c.95-.32 1.95-.5 3-.5ZM7.3 4.8c.3.4 1.8 2.6 3.5 5.1-4.1 1.1-7.7 1.1-8.1 1.1A8.5 8.5 0 0 1 7.3 4.8ZM2.4 12v-.3c.4 0 4.6.06 9-1.25.25.5.5 1 .7 1.5-3.6 1-5.5 4-5.8 4.5A8.4 8.4 0 0 1 2.4 12Zm3.9 6.1c.2-.4 1.6-3.2 5.4-4.4a35 35 0 0 1 1.8 6.4 8.4 8.4 0 0 1-7.2-2Zm8.7 1.3a37 37 0 0 0-1.6-6c2.8-.4 5.3.3 5.6.4a8.4 8.4 0 0 1-4 5.6Z" />
    </svg>
  );
}

export function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.17 1.69 2.58 4.09 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...props}
    >
      <rect width="20" height="16" x="2" y="4" rx="3" />
      <path d="m3 7 8.4 5.6a1 1 0 0 0 1.2 0L21 7" />
    </svg>
  );
}

/**
 * Live socials.
 *
 * Cloudive has no public profiles yet, so the footer leads with the two
 * channels that actually reach a human: WhatsApp and email. The brand glyphs
 * above stay exported — re-enabling one is a single line here.
 */
export const socialLinks = [
  { label: "WhatsApp", href: company.whatsapp, Icon: WhatsAppIcon, external: true },
  { label: "Email", href: `mailto:${company.email}`, Icon: MailIcon, external: false },
];
