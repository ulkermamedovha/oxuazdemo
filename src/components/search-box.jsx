import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { getCategories } from "/src/api/categories/categories";
import { useLang } from "/src/lib/i18n";
import { cn } from "/src/lib/utils";

// Live search: as the user types, after a short debounce we either
// jump straight to a matching category (e.g. "idman" -> İdman) or
// fall back to the generic /search results .
export function SearchBox({ className }) {
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const debounceRef = useRef(null);

  const { data: categories } = useQuery({
    queryKey: ["categories", lang],
    queryFn: getCategories,
    staleTime: 60_000,
  });

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    const query = value.trim();
    if (query.length === 0) return;

    debounceRef.current = setTimeout(() => {
      const normalized = query.toLocaleLowerCase("az");
      const matchedCategory = categories?.find((c) =>
        c.name?.toLocaleLowerCase("az").includes(normalized)
      );

      if (matchedCategory) {
        navigate({
          to: "/categories/$id",
          params: { id: matchedCategory._id },
          search: { page: 1 },
          replace: true,
        });
      } else {
        navigate({
          to: "/search",
          search: { q: query, page: 1 },
          replace: true,
        });
      }
    }, 400);

    return () => clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const query = value.trim();
    if (!query) return;

    const normalized = query.toLocaleLowerCase("az");
    const matchedCategory = categories?.find((c) =>
      c.name?.toLocaleLowerCase("az").includes(normalized)
    );

    if (matchedCategory) {
      navigate({ to: "/categories/$id", params: { id: matchedCategory._id }, search: { page: 1 } });
    } else {
      navigate({ to: "/search", search: { q: query,  page: 1 } });
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t("search")}
        className="w-full rounded-full border border-border bg-muted/40 py-2 pl-9 pr-4 text-sm outline-none transition-colors focus:border-ring focus:bg-background"
      />
    </form>
  );
}
