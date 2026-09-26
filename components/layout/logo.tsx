import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Cloudive wordmark: the real brand mark (public/brand/cloudive-mark.png,
 * generated from the client's art by scripts/generate-logo-assets.mjs) plus
 * the type lockup. The PNG has real transparency, so it sits on both themes.
 */
export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("group inline-flex items-center gap-2.5", className)}>
      <span className="relative size-10 shrink-0">
        <Image
          src="/brand/cloudive-mark.png"
          alt=""
          fill
          sizes="40px"
          priority
          className="object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-fg text-[1.05rem] font-semibold tracking-tight">Cloudive</span>
          <span className="text-muted text-[0.6rem] font-medium tracking-[0.24em] uppercase">
            Tech Innovation
          </span>
        </span>
      )}
    </span>
  );
}
