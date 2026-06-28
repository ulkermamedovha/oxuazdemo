import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "../components/ui/spinner";
import { Eye, ThumbsUp, ThumbsDown, Calendar } from "lucide-react";
import { api } from "../api/api";

export const Route = createFileRoute("/news/$newsId")({
  component: SingleNewsPage,
});

function SingleNewsPage() {
  const { newsId } = Route.useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ["news-detail", newsId],
    queryFn: async () => {
      console.log("Sorğu göndərilən Xəbər ID:", newsId);
      const response = await api.get(`/news/${newsId}`);
      return response.data;
    },
  });

  const news = data?.data || data?.news || data;

  if (isLoading) {
    return (
      <div className="flex h-60 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error || !news || (!news.title && !news.data?.title)) {
    return (
      <div className="p-8 text-center text-destructive font-semibold">
        Xəbər tapılmadı və ya yüklənərkən xəta baş verdi.
        <div className="text-xs text-muted-foreground mt-2">
          Xəta mesajı: {error?.message || "Məlumat strukturu uyğun deyil"}
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
      <h1 className="text-2xl font-black tracking-tight text-foreground md:text-4xl leading-tight">
        {news.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground border-b border-border pb-4">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          <span>Tarix: {news.createdAt ? new Date(news.createdAt).toLocaleDateString("az-AZ") : "Yoxdur"}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>Baxış: {news.view ?? 0}</span>
          </div>
          <div className="flex items-center gap-1 text-green-600 dark:text-green-500">
            <ThumbsUp className="h-4 w-4" />
            <span>Bəyənmə: {news.like ?? 0}</span>
          </div>
          <div className="flex items-center gap-1 text-destructive">
            <ThumbsDown className="h-4 w-4" />
            <span>Bəyənməmə: {news.dislike ?? 0}</span>
          </div>
        </div>
      </div>

      {(news.img || news.image) && (
        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-muted">
          <img
            src={news.img || news.image}
            alt={news.title}
            className="w-full aspect-video object-cover"
          />
        </div>
      )}

      <div className="mt-8 prose dark:prose-invert max-w-none text-foreground/90 text-lg leading-relaxed whitespace-pre-line">
        {news.content || news.description || news.text || "Bu xəbərin geniş mətni daxil edilməyib."}
      </div>
    </article>
  );
}