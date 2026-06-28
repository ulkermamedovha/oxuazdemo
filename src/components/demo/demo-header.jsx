import { LogIn, LogOut, Radio, Send, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
  </svg>
);

const QUICK_LINKS = [
  {
    name: "Telegram",
    href: "https://t.me/oxuaz",
    icon: Send,
    color: "hover:bg-[#2AABEE] hover:text-white",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/oxuaz",
    icon: FacebookIcon,
    color: "hover:bg-[#1877F2] hover:text-white",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@oxuaz",
    icon: YoutubeIcon,
    color: "hover:bg-[#FF0000] hover:text-white",
  },
  {
    name: "Play Market",
    href: "https://play.google.com/store",
    icon: Play,
    color: "hover:bg-[#01875F] hover:text-white",
  },
];

export function DemoHeader({ isAuthenticated, onLoginClick, onLogout }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-lg font-bold text-foreground">Demo idarəetmə paneli</h1>
        <p className="text-sm text-muted-foreground">
          Naviqasiya, autentifikasiya və reaksiya sistemi nümunəsi
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {QUICK_LINKS.map(({ name, href, icon: Icon, color }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={name}
            aria-label={name}
            className={`flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all duration-200 ${color}`}
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}

        <span className="h-6 w-px bg-border" />

        <a
          href="https://baku.tv/live"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-destructive/10 px-3 text-sm font-bold text-destructive transition-colors hover:bg-destructive/20"
        >
          <Radio className="h-4 w-4 animate-pulse" />
          LIVE
        </a>

        <span className="h-6 w-px bg-border" />

        {isAuthenticated ? (
          <Button variant="ghost" size="sm" onClick={onLogout}>
            <LogOut className="h-4 w-4" />
            Çıxış
          </Button>
        ) : (
          <Button size="sm" onClick={onLoginClick}>
            <LogIn className="h-4 w-4" />
            Login
          </Button>
        )}
      </div>
    </div>
  );
}