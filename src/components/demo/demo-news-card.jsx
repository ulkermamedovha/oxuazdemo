import { CalendarDays, Eye, ThumbsDown, ThumbsUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function DemoNewsCard({ item, vote, onVote, onOpen }) {
  const active = vote?.type ?? null;
  const likeCount = vote?.likes ?? item.likes;
  const dislikeCount = vote?.dislikes ?? item.dislikes;

  function handleLike(e) {
    e.stopPropagation();
    // If dislike is active, block — must un-dislike first (or just ignore)
    if (active === "dislike") return;
    onVote(item.id, "like");
  }

  function handleDislike(e) {
    e.stopPropagation();
    // If like is active, block
    if (active === "like") return;
    onVote(item.id, "dislike");
  }

  return (
    <Card
      className="group flex flex-col overflow-hidden py-0 ring-1 ring-border transition-all hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
      onClick={() => onOpen(item)}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-foreground/70 px-2.5 py-1 text-xs font-medium text-background backdrop-blur-sm">
          <Eye className="h-3.5 w-3.5" />
          {item.views}
        </span>
        <Badge
          variant="secondary"
          className="absolute bottom-3 left-3 rounded-md bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground"
        >
          {item.category}
        </Badge>
      </div>

      <CardContent className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="line-clamp-2 min-h-[56px] text-base font-bold leading-snug text-foreground transition-colors group-hover:text-foreground/70">
          {item.title}
        </h3>

        <p className="line-clamp-2 text-sm text-muted-foreground">{item.description}</p>

        <span className="self-start text-sm font-semibold text-primary">Ətraflı oxu →</span>

        <div className="mt-auto flex items-center justify-between border-t border-border pt-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <CalendarDays className="h-4 w-4" />
            <span>{item.publishedAt}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* LIKE — disabled when dislike is active */}
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={active === "like"}
              disabled={active === "dislike"}
              title={active === "dislike" ? "Əvvəlcə dislike-ı ləğv edin" : ""}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition-all",
                active === "like"
                  ? "border-green-600/20 bg-green-500/10 text-green-600"
                  : active === "dislike"
                  ? "cursor-not-allowed opacity-40 border-transparent text-muted-foreground"
                  : "border-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              <ThumbsUp className={cn("h-4 w-4", active === "like" && "fill-current")} />
              <span>{likeCount}</span>
            </button>

            {/* DISLIKE — disabled when like is active */}
            <button
              type="button"
              onClick={handleDislike}
              aria-pressed={active === "dislike"}
              disabled={active === "like"}
              title={active === "like" ? "Əvvəlcə like-ı ləğv edin" : ""}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition-all",
                active === "dislike"
                  ? "border-black/20 bg-black/5 text-black dark:border-white/30 dark:bg-white/10 dark:text-white"
                  : active === "like"
                  ? "cursor-not-allowed opacity-40 border-transparent text-muted-foreground"
                  : "border-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              <ThumbsDown className={cn("h-4 w-4", active === "dislike" && "fill-current")} />
              <span>{dislikeCount}</span>
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
