import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Menu, Radio, X, LogIn } from "lucide-react";

import { getCategories } from "../api/categories/categories";
import { Spinner } from "./ui/spinner";
import { ThemeToggle } from "./theme-toggle";
import { LangToggle } from "./lang-toggle";
import { CategorySidebar } from "./category-sidebar";
import { SearchBox } from "./search-box";
import { useLang } from "../lib/i18n";

const TRENDING_TAGS = [
  "Milli yığma",
  "Mərkəzi Bank",
  "Süni intellekt",
  "Milli teatr",
  "Sərhəd danışıqları",
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, lang } = useLang();

  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories", lang],
    queryFn: getCategories,
  });

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      {/* Top bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <Link to="/" className="-m-1.5 flex items-center p-1.5">
          <span className="text-2xl font-black tracking-tight text-foreground">
            oxu<span className="text-muted-foreground">.az</span>
          </span>
        </Link>

        {/* DƏYİŞİKLİK 1: Kiçik ekranlar üçün dil düyməsi yalnız mobil versiyada görünür */}
        <div className="lg:hidden">
          <LangToggle />
        </div>

        <div className="hidden flex-1 items-center md:flex">
          <SearchBox className="max-w-md" />
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {/* Böyük ekranlar üçün əsas dil düyməsi */}
          <LangToggle />
          <Link
            to="/admin/login"
            className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            <LogIn className="h-4 w-4" />
            {t("login")}
          </Link>
          <ThemeToggle />
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground lg:hidden"
        >
          <span className="sr-only">Open main menu</span>
          <Menu aria-hidden="true" className="size-6" />
        </button>
      </div>

      {/* Trending / live strip */}
      <div className="hidden border-t border-border bg-muted/30 lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-4 py-2 text-sm lg:px-8">
          {/* DƏYİŞİKLİK 2: Canlı yayım düyməsi kliklənəndə birbaşa Baku TV rəsmi yayımına keçir */}
          <a
            href="https://baku.tv/live"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            {t("live")}
          </a>
          {TRENDING_TAGS.map((tag) => (
            <Link
              key={tag}
              to="/search"
              search={{ q: tag, page: 1 }}
              className="shrink-0 cursor-pointer font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      {/* Category nav */}
      <div className="hidden border-t border-border lg:block">
        <nav
          aria-label="Categories"
          className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5 lg:px-8"
        >
          {isLoading ? (
            <Spinner />
          ) : (
            categories?.map((item) => (
              <Link
                key={item._id}
                to={`/categories/${item._id}`}
                activeProps={{
                  className: "bg-primary text-primary-foreground",
                }}
                className="shrink-0 rounded-full border border-border px-3.5 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
              >
                {item.name}
              </Link>
            ))
          )}
        </nav>
      </div>

      {/* Mobile drawer */}
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50 bg-foreground/20" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-background p-6 sm:max-w-sm sm:ring-1 sm:ring-border">
          <div className="flex items-center justify-between">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-xl font-black">
              oxu<span className="text-muted-foreground">.az</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-foreground"
            >
              <span className="sr-only">Close menu</span>
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <LangToggle />
            <Link
              to="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <LogIn className="h-4 w-4" />
              {t("login")}
            </Link>
            <ThemeToggle />
          </div>

          <SearchBox className="mt-4" />

          <CategorySidebar
            className="mt-6"
            onNavigate={() => setMobileMenuOpen(false)}
          />
        </DialogPanel>
      </Dialog>
    </header>
  );
}