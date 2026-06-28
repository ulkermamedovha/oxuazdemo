import { useLang } from "/src/lib/i18n";
import { cn } from "/src/lib/utils";

export function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex items-center overflow-hidden rounded-full border border-border text-xs font-semibold">
      {["AZ", "RU"].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          className={cn(
            "px-2.5 py-1 transition-colors",
            lang === code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted"
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
