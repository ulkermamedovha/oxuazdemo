import { useQuery } from "@tanstack/react-query";
import { useSearch, useNavigate } from "@tanstack/react-router";
import { getNews } from "/src/api/news/news";
import { NewsCard } from "/src/components/news/news-card";
import { NewsCardSkeleton } from "/src/components/news/news-card-skleton";
import { NewsPagination } from "/src/components/news/news-pagination";
import { useLang } from "/src/lib/i18n";

const PAGE_SIZE = 9;

export default function SearchResults() {
  const search = useSearch({ strict: false });
  const navigate = useNavigate();
  const q = search?.q ?? "";
  const page = Number(search?.page) || 1;
  const { t, lang } = useLang();

  const { data, isLoading } = useQuery({
    queryKey: ["news", "search", q, lang, page],
    queryFn: () => getNews({ search: q, page, limit: PAGE_SIZE }),
    enabled: q.trim().length > 0,
    placeholderData: (prev) => prev,
  });

  const items = data?.data ?? [];
  const totalPages =
    data?.totalPages ?? Math.max(1, Math.ceil((data?.total ?? items.length) / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-foreground">
          "{q}" {t("searchResultsFor")}
        </h1>
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          {t("home")}
        </button>
      </div>

      {q.trim().length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">{t("noNews")}</p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
              : items.map((item) => (
                  <NewsCard
                    key={item._id}
                    title={item.title}
                    img={item.img}
                    category_id={item.category_id}
                    createdAt={item.createdAt}
                    view={item.view}
                    like={item.like}
                    dislike={item.dislike}
                    to={`/news/${item._id}`}
                    id={item._id}
                  />
                ))}
          </div>

          {!isLoading && items.length === 0 && (
            <p className="py-12 text-center text-muted-foreground">{t("noNews")}</p>
          )}

          <NewsPagination totalPages={totalPages} />
        </>
      )}
    </div>
  );
}
