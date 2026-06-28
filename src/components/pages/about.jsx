import { useLang } from "/src/lib/i18n";

const CONTENT = {
  AZ: {
    title: "Haqqımızda",
    body: [
      "oxu.az Azərbaycanın aparıcı xəbər portallarından biridir. Komandamız gündəlik olaraq dünya, idman, cəmiyyət, mədəniyyət, iqtisadiyyat və texnologiya sahələrində son xəbərləri operativ şəkildə oxuculara çatdırır.",
      "Missiyamız obyektiv, dəqiq və vaxtında məlumat təqdim etməkdir. 2010-cu ildən bəri milyonlarla oxucunun etibar etdiyi mənbə olmağa davam edirik.",
    ],
  },
  RU: {
    title: "О нас",
    body: [
      "oxu.az — один из ведущих новостных порталов Азербайджана. Наша команда ежедневно оперативно освещает последние новости в мире, спорте, обществе, культуре, экономике и технологиях.",
      "Наша миссия — предоставлять объективную, точную и своевременную информацию. С 2010 года мы остаёмся источником, которому доверяют миллионы читателей.",
    ],
  },
};

export default function About() {
  const { lang } = useLang();
  const content = CONTENT[lang] ?? CONTENT.AZ;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <h1 className="mb-6 text-3xl font-black text-foreground">{content.title}</h1>
      <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
        {content.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}
