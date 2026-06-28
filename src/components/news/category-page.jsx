import { getCategoryById } from "/src/api/categories/categories";
import { useQuery } from "@tanstack/react-query";
import { useSearch } from "@tanstack/react-router";
import { NewsCardSkeleton } from "./news-card-skleton";
import { NewsCard } from "./news-card";
import { NewsPagination } from "./news-pagination";
import { CategorySidebar } from "../category-sidebar";
import { Route } from "/src/routes/categories/$id";
import { useLang } from "/src/lib/i18n";

const PAGE_SIZE = 9;

const NewsPage = () => {
  const { id } = Route.useParams();
  const search = useSearch({ strict: false });
  const page = Number(search?.page) || 1;
  const { t, lang } = useLang();

  const { data, isLoading } = useQuery({
    queryKey: ["news", "category", id, lang, page],
    queryFn: () => getCategoryById(id, { page, limit: PAGE_SIZE }),
    placeholderData: (prev) => prev,
  });

  const items = data?.data ?? [];
  const totalPages =
    data?.totalPages ?? Math.max(1, Math.ceil((data?.total ?? items.length) / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <CategorySidebar className="hidden lg:flex" />

        <div>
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
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
