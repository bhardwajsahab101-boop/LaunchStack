"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../app/components/navbar/navbar";
import Footer from "../../app/components/Footer/footer";

export default function AdminLogin() {
    const router = useRouter();
    const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@example.com";
    const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin";



    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        // Client-only check (simple). For production, move to server/API routes.
        await new Promise((r) => setTimeout(r, 300));

        const ok =
            email.trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase() &&
            password === ADMIN_PASSWORD;

        if (!ok) {
            setSubmitting(false);
            setError("Invalid credentials.");
            return;
        }

        // Store a lightweight session flag.
        sessionStorage.setItem("admin_authed", "1");
        router.push("/admin/data");
    }

    return (
        <div>
            <Navbar />
        <div className="mx-auto max-w-2xl px-6 py-12">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-10">
                <div className="text-center">
                    <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs sm:text-sm font-medium text-app-secondary">
                        Admin
                    </p>
                    {/* 
                    Admin
Login
Sign in to view booking submissions.

Email
admin@example.com
Password
•••••••••••
Invalid credentials.
Login
Tip: set NEXT_PUBLIC_ADMIN_EMAIL and NEXT_PUBLIC_ADMIN_PASSWORD in .env.local.
                    */}
                    <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-app">
                        Login
                    </h1>
                    <p className="mt-3 text-sm text-app-secondary">
                        Sign in to view booking submissions.
                    </p>
                </div>

                <form onSubmit={onSubmit} className="mt-8 space-y-5">
                    <label className="block">
                        <span className="text-sm font-medium text-app-secondary">Email</span>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            required
                            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-app placeholder:text-app-secondary/70 outline-none focus:ring-2 focus:ring-accent/30"
                            placeholder="admin@..."
                        />
                    </label>

                    <label className="block">
                        <span className="text-sm font-medium text-app-secondary">Password</span>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            required
                            className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-app placeholder:text-app-secondary/70 outline-none focus:ring-2 focus:ring-accent/30"
                            placeholder="••••••••"
                        />
                    </label>

                    {error ? (
                        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                            {error}
                        </div>
                    ) : null}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-2xl bg-accent px-6 py-4 text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent/40 disabled:opacity-60"
                    >
                        {submitting ? "Signing in…" : "Login"}
                    </button>
                </form>

                <p className="mt-6 text-center text-xs text-app-secondary">
                    Tip: set <span className="text-app">NEXT_PUBLIC_ADMIN_EMAIL</span> and <span className="text-app">NEXT_PUBLIC_ADMIN_PASSWORD</span> in <span className="text-app">.env.local</span>.
                </p>
            </div>
        </div>
        <Footer />
        </div>
    );
}

