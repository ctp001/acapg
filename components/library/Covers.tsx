import { Logo, cn } from "@/components/ui/ui";

/** Study-guide style cover: brand bar, big "SAT", coloured title band, outline lines. */
export function StudyCover({ color, kicker, title, lines, className }: { color: string; kicker: string; title: string; lines: string[]; className?: string }) {
  return (
    <div className={cn("@container relative aspect-[3/4] w-full overflow-hidden rounded-md shadow-[0_6px_16px_-6px_rgba(0,0,0,.35)] ring-1 ring-black/5", className)} style={{ background: color }}>
      <div className="absolute inset-y-0 left-0 w-[6%] bg-black/15" />
      <div className="flex h-full flex-col pl-[10%] pr-[7%] pt-[7%] text-white">
        <div className="flex items-center gap-1.5 text-[5.33cqw] font-bold tracking-[0.12em] opacity-90">
          <span className="rounded-[3px] bg-white p-[1px]"><span className="block w-[7.3cqw] [&_img]:h-auto [&_img]:w-full"><Logo size={11} /></span></span>ACAPG
        </div>
        <div className="mt-[8%] text-[4.67cqw] font-semibold tracking-[0.14em] opacity-80">{kicker.toUpperCase()}</div>
        <div className="text-[22.67cqw] leading-[0.95] font-black tracking-tight">SAT</div>
        <div className="mt-[4%] -mr-[7%] bg-white/95 px-1.5 py-1 text-[6.00cqw] leading-tight font-extrabold tracking-wide" style={{ color }}>
          {title.toUpperCase()}
        </div>
        <div className="mt-[8%] space-y-[3.3cqw]">
          {lines.slice(0, 7).map((l, i) => (
            <div key={i} className="flex items-center gap-1 text-[4.00cqw] leading-none opacity-85">
              <span className="h-[2.6cqw] w-[2.6cqw] shrink-0 rounded-[1px] bg-white/80" />
              <span className="truncate">{l}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Printable worksheet thumbnail: white page with a coloured header strip. */
export function SheetCover({ color, title, rows = 9, className }: { color: string; title: string; rows?: number; className?: string }) {
  return (
    <div className={cn("@container aspect-[3/4] w-full overflow-hidden rounded-md bg-white shadow-[0_6px_16px_-8px_rgba(0,0,0,.3)] ring-1 ring-black/10", className)}>
      <div className="h-[9%]" style={{ background: color }} />
      <div className="px-[9%] pt-[8%]">
        <div className="text-[4.67cqw] font-bold text-ink-2">ACAPG</div>
        <div className="mt-1 line-clamp-3 text-[6.00cqw] leading-tight font-bold text-ink">{title}</div>
        <div className="mt-[10%] space-y-[4cqw]">
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} className="h-[2cqw] rounded bg-line" style={{ width: `${55 + ((i * 37) % 40)}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Classic-novel cover for the reading list. */
export function NovelCover({ color, title, author, className }: { color: string; title: string; author: string; className?: string }) {
  return (
    <div className={cn("@container relative aspect-[3/4] w-full overflow-hidden rounded-md shadow-[0_6px_16px_-6px_rgba(0,0,0,.35)] ring-1 ring-black/5", className)} style={{ background: color }}>
      <div className="absolute inset-[6%] rounded-[3px] border border-[#e9dcc3]/50" />
      <div className="absolute inset-[9%] flex flex-col items-center justify-between py-[8%] text-center text-[#f4ead6]">
        <div className="h-px w-1/3 bg-[#e9dcc3]/60" />
        <div className="font-serif text-[10.00cqw] leading-tight font-semibold">{title}</div>
        <div className="flex flex-col items-center gap-2">
          <div className="text-[6.00cqw] tracking-[0.12em] opacity-80">{author.toUpperCase()}</div>
          <div className="h-px w-1/3 bg-[#e9dcc3]/60" />
        </div>
      </div>
    </div>
  );
}
