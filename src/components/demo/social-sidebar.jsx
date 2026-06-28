import { Facebook, Instagram, Twitter, Play } from "lucide-react";

import { cn } from "@/lib/utils";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: Facebook,
    hoverClass: "hover:bg-[#1877F2] hover:text-white",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: Instagram,
    hoverClass:
      "hover:bg-gradient-to-tr hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5] hover:text-white",
  },
  {
    name: "Twitter / X",
    href: "https://twitter.com",
    icon: Twitter,
    hoverClass: "hover:bg-black hover:text-white",
  },
  {
    name: "Google Play",
    href: "https://play.google.com",
    icon: Play,
    hoverClass:
      "hover:bg-gradient-to-tr hover:from-[#00d2ff] hover:via-[#34a853] hover:to-[#fbbc04] hover:text-white",
  },
];

// Vertical sticky sidebar of social / platform icons. Meant to sit in the
// left rail of a `lg:grid-cols-[64px_1fr]` layout (see components/pages/demo.jsx)
// so it scrolls with the page until it hits `top-24`, then stays put.
export function SocialSidebar({ className }) {
  return (
    <aside className={cn("lg:flex", className)}>
      <nav
        aria-label="Sosial şəbəkələr"
        className="sticky top-24 flex flex-col items-center gap-2 self-start rounded-2xl border border-border bg-card/80 p-2 shadow-sm backdrop-blur"
      >
        {SOCIAL_LINKS.map(({ name, href, icon: Icon, hoverClass }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={name}
            aria-label={name}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl text-muted-foreground transition-all duration-300",
              hoverClass
            )}
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </nav>
    </aside>
  );
}
