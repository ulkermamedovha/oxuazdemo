import { LogIn, LogOut, Radio } from "lucide-react";
import { Facebook, Youtube, Send, Play } from "lucide-react";

import { Button } from "@/components/ui/button";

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
    icon: Facebook,
    color: "hover:bg-[#1877F2] hover:text-white",
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@oxuaz",
    icon: Youtube,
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
        {/* Sürətli keçidlər */}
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

        {/* LIVE düyməsi */}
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

        {/* Admin girişi */}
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
