import { cn } from "@/lib/utils";

// Placeholder portrait until real photos arrive. Swap for <Image src="/team/name.jpg" .../>.
export function PlaceholderPortrait({ label, className, tone = 0 }: { label: string; className?: string; tone?: number }) {
  const tones = [
    "from-[#2f4bb5] via-[#6a3fa6] to-[#e9893f]",
    "from-[#1f3a5f] via-[#2f4bb5] to-[#6fc3ff]",
    "from-[#6a3fa6] via-[#b65b8a] to-[#ffb547]",
    "from-[#22324f] via-[#3d6b6a] to-[#a7c4a0]",
  ];
  return (
    <div role="img" aria-label={`${label} (placeholder photo)`} className={cn("relative overflow-hidden rounded-3xl bg-gradient-to-br", tones[tone % tones.length], className)}>
      <svg viewBox="0 0 200 240" className="absolute inset-x-0 bottom-0 h-[86%] w-full text-white/25" aria-hidden>
        <circle cx="100" cy="88" r="42" fill="currentColor" />
        <path d="M18 240c4-56 40-86 82-86s78 30 82 86z" fill="currentColor" />
      </svg>
      <span className="absolute left-3 top-3 rounded-full bg-black/25 px-2.5 py-1 text-[11px] sm:left-4 sm:top-4 sm:px-3 font-medium uppercase tracking-widest text-white/90 backdrop-blur">
        Photo coming soon
      </span>
    </div>
  );
}
