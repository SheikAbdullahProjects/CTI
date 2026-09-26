"use client";

import { Marquee } from "@/components/ui/marquee";
import { clientLogos } from "@/lib/content";

/** Client wordmarks rendered as type lockups — no logo assets required. */
function Wordmark({ name, note }: { name: string; note: string }) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="group flex shrink-0 items-center gap-3 px-2">
      <span className="border-border/80 text-muted group-hover:border-brand/60 group-hover:text-brand grid size-9 shrink-0 place-items-center rounded-xl border transition-colors duration-400">
        <span className="text-[0.7rem] font-semibold tracking-tight">{initials}</span>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-muted group-hover:text-fg text-sm font-medium tracking-tight whitespace-nowrap transition-colors duration-400 sm:text-base">
          {name}
        </span>
        <span className="text-muted/70 text-[0.68rem] tracking-wide uppercase">{note}</span>
      </span>
    </div>
  );
}

export function LogosMarquee() {
  return (
    <section aria-label="Clients" className="border-border/60 relative border-y py-10 sm:py-12">
      <div className="container-x">
        <p className="text-muted mb-7 text-center text-[0.7rem] font-medium tracking-[0.3em] uppercase">
          Recently delivered for
        </p>
      </div>
      <Marquee duration={30} gap="2.5rem" ariaLabel="Clients we have delivered for">
        {clientLogos.map((logo) => (
          <Wordmark key={logo.name} name={logo.name} note={logo.note} />
        ))}
      </Marquee>
    </section>
  );
}
