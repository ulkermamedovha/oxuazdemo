import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: FacebookIcon,
    hoverClass: "hover:bg-[#1877F2] hover:text-white",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: InstagramIcon,
    hoverClass: "hover:bg-gradient-to-tr hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5] hover:text-white",
  },
  {
    name: "Twitter / X",
    href: "https://twitter.com",
    icon: TwitterIcon,
    hoverClass: "hover:bg-black hover:text-white",
  },
  {
    name: "Google Play",
    href: "https://play.google.com",
    icon: Play,
    hoverClass: "hover:bg-gradient-to-tr hover:from-[#00d2ff] hover:via-[#34a853] hover:to-[#fbbc04] hover:text-white",
  },
];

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