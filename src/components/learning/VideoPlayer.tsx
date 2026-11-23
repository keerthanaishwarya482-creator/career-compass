import { useState } from "react";
import { Play } from "lucide-react";
import type { VideoClass } from "@/lib/roadmaps";

/** Shows the thumbnail first and only loads YouTube when the learner presses play. */
export function VideoPlayer({ video, onPlay }: { video: VideoClass; onPlay?: () => void }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink shadow-card">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => {
            setPlaying(true);
            onPlay?.();
          }}
          className="group absolute inset-0 size-full cursor-pointer"
          aria-label={`Play video class: ${video.title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
            alt=""
            className="size-full object-cover opacity-80 transition-opacity group-hover:opacity-95"
            loading="lazy"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
          <span className="absolute top-1/2 left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-transform group-hover:scale-110">
            <Play className="ml-1 size-7 fill-current" />
          </span>
          <span className="absolute right-4 bottom-4 left-4 text-left">
            <span className="block text-base font-bold leading-snug text-ink-foreground sm:text-lg">{video.title}</span>
            <span className="mt-1 block text-xs font-medium text-ink-muted">
              {video.channel} · {video.length}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
