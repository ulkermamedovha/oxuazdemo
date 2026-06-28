import { Radio } from "lucide-react";
import { useLang } from "/src/lib/i18n";

const TEXT = {
  AZ: {
    title: "Canlı yayım",
    desc: "oxu.az TV-nin canlı yayımına xoş gəldiniz. Yayım aktiv olduqda burada avtomatik başlayacaq.",
    offline: "Hazırda canlı yayım yoxdur",
  },
  RU: {
    title: "Прямой эфир",
    desc: "Добро пожаловать на прямую трансляцию oxu.az TV. Когда эфир активен, он начнётся здесь автоматически.",
    offline: "Сейчас нет прямого эфира",
  },
};

export default function Live() {
  const { lang } = useLang();
  const t = TEXT[lang] ?? TEXT.AZ;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <div className="mb-6 flex items-center gap-2">
        <span className="flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
          <Radio className="h-3.5 w-3.5 animate-pulse" />
          LIVE
        </span>
        <h1 className="text-2xl font-black text-foreground">{t.title}</h1>
      </div>

      <p className="mb-6 text-muted-foreground">{t.desc}</p>

      <div className="flex aspect-video w-full items-center justify-center rounded-xl border border-border bg-muted/40">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <Radio className="h-10 w-10" />
          <p className="text-sm font-medium">{t.offline}</p>
        </div>
      </div>
    </div>
  );
}
