import playIcon from "../../assets/play_icon.svg";
import { resolveMediaUrl } from "../../services/api";

export default function VlogCard({
  vlog,
  onWatch,
  onToggleLike,
  onMenuClick,
  compact = false,
}) {
  const thumbSrc = resolveMediaUrl(vlog.thumbnailUrl);

  return (
    <div className="group flex flex-col gap-2">
      {/* Thumbnail */}
      <button
        type="button"
        onClick={() => onWatch?.(vlog)}
        className={`relative w-full overflow-hidden rounded-xl bg-neutral-300/90 text-left shadow-md transition-transform hover:scale-[1.01] ${
          compact ? "aspect-video" : "aspect-video"
        }`}
      >
        {thumbSrc ? (
          <img
            src={thumbSrc}
            alt={vlog.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-neutral-300 to-neutral-400" />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors group-hover:bg-black/25">
          <img src={playIcon} alt="Play" className="h-9 w-9 opacity-90" />
        </div>
      </button>

      {/* Title + Like / Menu row */}
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onWatch?.(vlog)}
          className="line-clamp-2 text-left text-sm font-bold uppercase tracking-wide text-white hover:underline"
        >
          {vlog.title}
        </button>

        <div className="flex shrink-0 items-center gap-1.5">
          {onToggleLike && (
            <button
              type="button"
              onClick={() => onToggleLike(vlog)}
              title={vlog.isLiked ? "Unlike" : "Like"}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold transition-colors ${
                vlog.isLiked
                  ? "bg-amber-400 text-zinc-900 shadow-sm"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              <span>{vlog.isLiked ? "▲" : "△"}</span>
              <span>{vlog.likesCount ?? 0}</span>
            </button>
          )}

          {onMenuClick && (
            <button
              type="button"
              aria-label="Vlog options"
              onClick={() => onMenuClick(vlog)}
              className="rounded-md px-1.5 py-0.5 text-lg leading-none text-white/90 hover:bg-white/15"
            >
              ⋮
            </button>
          )}
        </div>
      </div>

      {/* Views */}
      <p className="text-xs text-white/80">▶ {vlog.views ?? 0} views</p>

      {/* Tags */}
      {vlog.tags?.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-white/75">Tags:</span>
          {vlog.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-neutral-700/90 px-2.5 py-0.5 text-[11px] font-medium text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
