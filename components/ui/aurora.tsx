import { cn } from "@/lib/utils";

type Blob = {
  className: string;
  /** Tailwind gradient classes, e.g. "from-sky-500/40 to-blue-700/10" */
  gradient: string;
};

const defaultBlobs: Blob[] = [
  { className: "left-[-10%] top-[-18%] h-[38rem] w-[38rem]", gradient: "from-sky-400/45 to-blue-700/5" },
  {
    className: "right-[-12%] top-[6%] h-[32rem] w-[32rem]",
    gradient: "from-violet-500/45 to-fuchsia-600/5",
  },
  {
    className: "left-[28%] bottom-[-24%] h-[34rem] w-[34rem]",
    gradient: "from-cyan-400/35 to-indigo-600/5",
  },
];

/**
 * Soft gradient blob field + faint technical grid.
 * Plain CSS animation (composited transforms only), no JavaScript.
 */
export function AuroraBackground({
  blobs = defaultBlobs,
  grid = true,
  className,
  animate = true,
}: {
  blobs?: Blob[];
  grid?: boolean;
  className?: string;
  animate?: boolean;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {grid && <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />}
      <div className="aurora">
        {blobs.map((blob, index) => (
          <span
            key={index}
            className={cn("bg-gradient-to-br", blob.gradient, blob.className)}
            style={{ animation: animate ? `blob ${18 + index * 6}s ease-in-out ${index * 0.8}s infinite` : undefined }}
          />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-(--bg)" />
    </div>
  );
}
