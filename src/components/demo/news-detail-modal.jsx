import { CalendarDays, Eye, ThumbsDown, ThumbsUp, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function NewsDetailModal({ item, vote, onVote, open, onOpenChange }) {
  if (!item) return null;

  const active = vote?.type ?? null;
  const likeCount = vote?.likes ?? item.likes;
  const dislikeCount = vote?.dislikes ?? item.dislikes;

  function handleLike() {
    if (active === "dislike") return; // blocked
    onVote(item.id, "like");
  }

  function handleDislike() {
    if (active === "like") return; // blocked
    onVote(item.id, "dislike");
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-hidden rounded-2xl p-0 sm:max-w-2xl">
        {/* Hero image */}
        <div className="relative aspect-[16/7] w-full overflow-hidden bg-muted">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
          {/* Category badge over image */}
          <Badge
            variant="secondary"
            className="absolute bottom-4 left-4 rounded-md bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground"
          >
            {item.category}
          </Badge>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4 p-6">
          <DialogHeader className="gap-2 p-0">
            <DialogTitle className="text-xl font-bold leading-snug sm:text-2xl text-foreground">
              {item.title}
            </DialogTitle>
            <DialogDescription asChild>
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {item.publishedAt}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" />
                  {item.views.toLocaleString("az-AZ")} baxış
                </span>
              </div>
            </DialogDescription>
          </DialogHeader>

          <p className="text-sm leading-relaxed text-foreground">{item.body}</p>

          {/* Reaction row */}
          <div className="flex items-center gap-2 border-t border-border pt-4">
            {/* LIKE */}
            <button
              type="button"
              onClick={handleLike}
              aria-pressed={active === "like"}
              disabled={active === "dislike"}
              title={active === "dislike" ? "Əvvəlcə dislike-ı ləğv edin" : ""}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all",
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

            {/* DISLIKE */}
            <button
              type="button"
              onClick={handleDislike}
              aria-pressed={active === "dislike"}
              disabled={active === "like"}
              title={active === "like" ? "Əvvəlcə like-ı ləğv edin" : ""}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all",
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
      </DialogContent>
    </Dialog>
  );
}
