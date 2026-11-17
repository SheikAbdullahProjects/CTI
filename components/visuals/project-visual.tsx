import { cn } from "@/lib/utils";
import type { Project } from "@/lib/content";

/**
 * Case-study artwork generated from the project's accent pair.
 *
 * Deliberately asset-free: every card renders a distinct abstract UI
 * composition in SVG/CSS so the grid always looks intentional (and never
 * shows a broken image), while staying theme-aware and resolution independent.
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
        {kind === "funnel" && <FunnelArt from={from} to={to} />}
        {kind === "agent" && <AgentArt from={from} to={to} />}
        {kind === "mesh" && <MeshArt from={from} to={to} />}
        {kind === "app" && <AppArt from={from} to={to} />}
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

function DashboardArt({ from, to }: { from: string; to: string }) {
  const bars = [46, 68, 34, 82, 58, 74, 40];
  return (
    <Frame label="Analytics">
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
      <svg viewBox="0 0 200 40" className="h-8 w-full" aria-hidden>
        <path
          d="M2 32 L30 24 L58 28 L86 12 L114 18 L142 6 L170 14 L198 4"
          fill="none"
          stroke={from}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </Frame>
  );
}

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
              +{18 + index * 7}%
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/** Bill with line items, tax split and a paid stamp — for billing builds. */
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

/** Week grid of booked orders — for shop and advance-order builds. */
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

function FunnelArt({ from, to }: { from: string; to: string }) {
  const steps = [
    { width: 100, label: "Sessions", value: "184k" },
    { width: 76, label: "Signups", value: "21.4k" },
    { width: 54, label: "Qualified", value: "6.2k" },
    { width: 34, label: "Closed", value: "₹18L" },
  ];
  return (
    <Frame label="Funnel">
      <div className="flex flex-1 flex-col justify-center gap-2.5">
        {steps.map((step, index) => (
          <div key={step.label} className="flex items-center gap-2">
            <span
              className="flex h-6 items-center rounded-md px-2 text-[0.55rem] font-semibold text-white/95"
              style={{
                width: `${step.width}%`,
                background: `linear-gradient(90deg, ${index < 2 ? from : to}, ${to}66)`,
              }}
            >
              {step.label}
            </span>
            <span className="text-fg/70 text-[0.55rem] font-semibold tabular-nums">{step.value}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function AgentArt({ from, to }: { from: string; to: string }) {
  return (
    <Frame label="Support agent">
      <div className="flex flex-1 flex-col justify-center gap-2">
        <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-white/8 px-3 py-2">
          <span className="block h-1.5 w-24 rounded-full bg-white/30" />
          <span className="mt-1.5 block h-1.5 w-16 rounded-full bg-white/20" />
        </div>
        <div
          className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-3 py-2"
          style={{ background: `linear-gradient(120deg, ${from}, ${to})` }}
        >
          <span className="block h-1.5 w-28 rounded-full bg-white/70" />
          <span className="mt-1.5 block h-1.5 w-20 rounded-full bg-white/50" />
          <span className="mt-1.5 block h-1.5 w-10 rounded-full bg-white/40" />
        </div>
        <div className="text-fg/70 mt-1 flex items-center gap-2 text-[0.55rem] font-semibold">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          72% auto-resolved · human handoff ready
        </div>
      </div>
    </Frame>
  );
}

function MeshArt({ from, to }: { from: string; to: string }) {
  const cols = 6;
  const rows = 4;
  return (
    <Frame label="Pipeline">
      <div className="relative flex-1 overflow-hidden rounded-xl bg-black/20">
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

function AppArt({ from, to }: { from: string; to: string }) {
  return (
    <div className="flex h-full items-end justify-center gap-4">
      <div className="glass-strong h-[92%] w-24 rounded-[1.25rem] border-white/15 p-2.5 shadow-2xl">
        <span className="mx-auto mb-2 block h-1 w-6 rounded-full bg-white/30" />
        <div className="flex flex-col gap-2">
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              className="flex items-center gap-1.5 rounded-lg px-1.5 py-1"
              style={{ background: row === 1 ? `${from}33` : "rgba(255,255,255,0.05)" }}
            >
              <span className="size-3 rounded-md" style={{ background: row % 2 ? to : from }} />
              <span className="h-1 flex-1 rounded-full bg-white/25" />
            </div>
          ))}
        </div>
        <div
          className="mt-3 grid h-7 place-items-center rounded-lg text-[0.5rem] font-bold text-white"
          style={{ background: `linear-gradient(120deg, ${from}, ${to})` }}
        >
          SYNC
        </div>
      </div>
      <div className="flex-1 pb-2">
        <div className="glass flex items-center gap-2 rounded-xl px-2.5 py-2">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          <span className="text-fg/70 text-[0.55rem] font-medium">Route optimized · offline ready</span>
        </div>
      </div>
    </div>
  );
}
