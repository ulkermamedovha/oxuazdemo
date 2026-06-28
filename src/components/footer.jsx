import { Link } from "@tanstack/react-router";
import { useLang } from "/src/lib/i18n";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="mt-12 border-t border-border bg-muted/30">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between lg:px-8">
        <span className="text-lg font-black text-foreground">
          oxu<span className="text-muted-foreground">.az</span>
        </span>

        <nav className="flex items-center gap-6">
          <Link to="/" className="hover:text-foreground">
            {t("home")}
          </Link>
          <Link to="/about" className="hover:text-foreground">
            {t("about")}
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            {t("contact")}
          </Link>
        </nav>

        <p>&copy; {new Date().getFullYear()} oxu.az</p>
      </div>
    </footer>
  );
}
