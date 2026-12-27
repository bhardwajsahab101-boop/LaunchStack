"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, AlertCircle, Loader2, ArrowRight } from "lucide-react";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/Footer/footer";

interface AdminLoginProps {
  isConfigured?: boolean;
}

export default function AdminLogin({ isConfigured = true }: AdminLoginProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setError(data.error || "Authentication failed. Please check your credentials.");
        setSubmitting(false);
        return;
      }

      router.push("/admin/data");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[#C9A24D]/20 bg-[#111114] p-8 sm:p-10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#C9A24D]/30 bg-[#18181C] text-[#C9A24D]">
              <Lock className="h-5 w-5" />
            </div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C9A24D]">
              Restricted Access
            </p>
            <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F2EB]">
              Studio Operations Login
            </h1>
            <p className="mt-2 text-sm text-[#9C968B]">
              Sign in with your server-provisioned administrator credentials.
            </p>
          </div>

          {!isConfigured && (
            <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-200 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <span>
                Server admin authentication variables (<code className="font-mono">ADMIN_EMAIL</code>,{" "}
                <code className="font-mono">ADMIN_PASSWORD_HASH</code>,{" "}
                <code className="font-mono">ADMIN_SESSION_SECRET</code>) are not configured in this environment.
              </span>
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-mono uppercase tracking-wider text-[#9C968B] mb-2">
                Administrator Email
              </label>
              <input
                id="admin-email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                autoComplete="username"
                required
                className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9C968B]/50 focus:border-[#C9A24D] focus:outline-none transition-colors"
                placeholder="admin@launchstack.in"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-mono uppercase tracking-wider text-[#9C968B] mb-2">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-white/10 bg-[#09090B] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-[#9C968B]/50 focus:border-[#C9A24D] focus:outline-none transition-colors"
                placeholder="••••••••••••"
              />
            </div>

            {error && (
              <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !isConfigured}
              className="w-full btn-gold rounded-xl px-6 py-3.5 text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Session...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
