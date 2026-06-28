import { Mail, MapPin, Phone } from "lucide-react";
import { useLang } from "/src/lib/i18n";

const TEXT = {
  AZ: {
    title: "Əlaqə",
    desc: "Suallarınız və təklifləriniz üçün bizimlə əlaqə saxlayın.",
    address: "Bakı şəhəri, Azərbaycan",
  },
  RU: {
    title: "Контакты",
    desc: "Свяжитесь с нами по любым вопросам и предложениям.",
    address: "г. Баку, Азербайджан",
  },
};

export default function Contact() {
  const { lang } = useLang();
  const t = TEXT[lang] ?? TEXT.AZ;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <h1 className="mb-2 text-3xl font-black text-foreground">{t.title}</h1>
      <p className="mb-8 text-muted-foreground">{t.desc}</p>

      <div className="space-y-4 rounded-xl border border-border p-6">
        <div className="flex items-center gap-3 text-foreground">
          <Phone className="h-5 w-5 text-muted-foreground" />
          <a href="tel:+994120000000" className="font-medium">(012) 000 00 00</a>
        </div>
        <div className="flex items-center gap-3 text-foreground">
          <Mail className="h-5 w-5 text-muted-foreground" />
          <a href="mailto:info@oxu.az" className="font-medium">info@oxu.az</a>
        </div>
        <div className="flex items-center gap-3 text-foreground">
          <MapPin className="h-5 w-5 text-muted-foreground" />
          <span className="font-medium">{t.address}</span>
        </div>
      </div>
    </div>
  );
}
