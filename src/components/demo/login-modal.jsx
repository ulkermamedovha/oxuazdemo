import { useState } from "react";
import { Mail, KeyRound } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DEMO_CODE = "123456";

export function LoginModal({ open, onOpenChange, onSuccess }) {
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  function resetForm() {
    setStep("email");
    setEmail("");
    setCode("");
    setError("");
    setSending(false);
  }

  function handleOpenChange(next) {
    if (!next) resetForm();
    onOpenChange(next);
  }

  async function handleSendCode(e) {
    e.preventDefault();
    setError("");
    if (!email.trim()) { setError("Email daxil edin"); return; }
    setSending(true);
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    toast.success(`Doğrulama kodu ${email} ünvanına göndərildi`);
    setStep("code");
  }

  function handleVerifyCode(e) {
    e.preventDefault();
    setError("");
    if (code === DEMO_CODE) {
      toast.success("Uğurla daxil oldunuz");
      resetForm();
      onSuccess();
    } else {
      setError("Kod yanlışdır. Demo üçün: 123456");
      toast.error("Kod yanlışdır");
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Login</DialogTitle>
          <DialogDescription>
            {step === "email"
              ? "Email ünvanınızı daxil edin, sizə doğrulama kodu göndərək."
              : (
                <>
                  <span className="font-medium text-foreground">{email}</span> ünvanına
                  göndərilən 6 rəqəmli kodu daxil edin.{" "}
                  <span className="text-xs">
                    Demo: <span className="font-semibold text-foreground">123456</span>
                  </span>
                </>
              )}
          </DialogDescription>
        </DialogHeader>

        {step === "email" ? (
          <form onSubmit={handleSendCode} className="flex flex-col gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@demo.az"
                  className="pl-8"
                  autoComplete="email"
                  required
                />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full" disabled={sending}>
              {sending ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Göndərilir…
                </span>
              ) : "Kod göndər"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyCode} className="flex flex-col gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-code">Doğrulama kodu</Label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="login-code"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="123456"
                  className="pl-8 tracking-[0.4em] text-center font-mono text-lg"
                  autoComplete="one-time-code"
                  required
                />
              </div>
            </div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full">Daxil ol</Button>
            <button
              type="button"
              className="text-xs text-muted-foreground underline-offset-4 hover:underline"
              onClick={() => { setStep("email"); setCode(""); setError(""); }}
            >
              ← Emaili dəyişdir
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
