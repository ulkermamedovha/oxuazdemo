import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  Globe,
  Trophy,
  Users,
  Palette,
  TrendingUp,
  Cpu,
  Folder,
} from "lucide-react";
import { getCategories } from "/src/api/categories/categories";
import { Spinner } from "/src/components/ui/spinner";
import { Separator } from "/src/components/ui/separator";
import { cn } from "/src/lib/utils";
import { useLang } from "/src/lib/i18n";

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const ICONS = {
  "dünya": Globe,
  "idman": Trophy,
  "cəmiyyət": Users,
  "mədəniyyət": Palette,
  "iqtisadiyyat": TrendingUp,
  "texnologiya": Cpu,
};

function iconFor(name = "") {
  return ICONS[name.trim().toLowerCase()] ?? Folder;
}

function SidebarLink({ to, href, icon: Icon, label, isActive, onClick }) {
  const linkProps = to ? { to } : { href };
  const Component = to ? Link : "a";

  return (
    <Component
      {...linkProps}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-foreground hover:bg-muted"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      {label}
    </Component>
  );
}

export function CategorySidebar({ className, onNavigate }) {
  const { t, lang } = useLang();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const { data: categories, isLoading } = useQuery({
    queryKey: ["categories", lang],
    queryFn: getCategories,
  });

  return (
    <nav className={cn("flex flex-col gap-1", className)}>
      <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {t("categories")}
      </p>

      {isLoading ? (
        <div className="px-3 py-2">
          <Spinner />
        </div>
      ) : (
        categories?.map((item) => {
          const Icon = iconFor(item.name);
          const href = `/categories/${item._id}`;
          const isActive = pathname === href;

          return (
            <SidebarLink
              key={item._id}
              to={href}
              icon={Icon}
              label={item.name}
              isActive={isActive}
              onClick={onNavigate}
            />
          );
        })
      )}

      <Separator className="my-3" />

      <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {t("quickLinks")}
      </p>

      <a
        href="https://instagram.com/oxu.az"
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <InstagramIcon className="h-4 w-4 shrink-0" />
        Instagram
      </a>

      <a
        href="https://facebook.com/oxu.az"
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        <FacebookIcon className="h-4 w-4 shrink-0" />
        Facebook
      </a>
    </nav>
  );
}