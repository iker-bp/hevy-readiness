import Link from "next/link";
import { Activity, ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — Hevy Readiness",
  description:
    "Privacy Policy for Hevy Readiness, an unofficial read-only companion web app for Hevy.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-10 flex items-center justify-between border-b border-zinc-800/80 pb-5">
        <Link href="/" className="flex items-center gap-2.5 text-zinc-100 transition hover:opacity-90">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10">
            <Activity className="h-5 w-5 text-emerald-400" />
          </div>
          <span className="text-lg font-bold tracking-tight">Hevy Readiness</span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
      </header>

      <article className="space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-4xl">
            Privacy Policy — Hevy Readiness
          </h1>
          <p className="mt-2 text-sm text-zinc-400">Effective Date: December 19, 2026</p>
        </div>

        <section className="space-y-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6">
          <h2 className="text-base font-semibold text-zinc-100">1. Overview</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Hevy Readiness is a read-only companion web app built for Hevy users to visualize
            muscle fatigue and recovery. It never modifies, creates, or deletes data in your Hevy
            account.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6">
          <h2 className="text-base font-semibold text-zinc-100">2. Data We Access</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Via Hevy OAuth 2.0, the app reads your user profile (username and avatar), recent
            workouts (last 7 or 14 days), and exercise metadata solely to compute muscle readiness
            scores and generate your optional shareable PNG summary card.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6">
          <h2 className="text-base font-semibold text-zinc-100">3. Data Storage &amp; Security</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            We do not use an external database and we do not store your workout history on our
            servers. Authentication tokens are stored strictly in secure, HttpOnly cookies in your
            browser to maintain your session. All processing happens on the fly.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6">
          <h2 className="text-base font-semibold text-zinc-100">4. AI &amp; Third Parties</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Hevy user data is never sold, shared with third parties, or used to train AI models.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6">
          <h2 className="text-base font-semibold text-zinc-100">
            5. Revoking Access / Data Removal
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            You can log out at any time from the app (which clears your session cookies) or revoke
            access directly from your Hevy account settings.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6">
          <h2 className="text-base font-semibold text-zinc-100">6. Contact</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            For any privacy questions, contact the developer via the Hevy Readiness GitHub
            repository:{" "}
            <a
              href="https://github.com/iker-bp/hevy-readiness"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-2 transition hover:text-emerald-300"
            >
              github.com/iker-bp/hevy-readiness
            </a>
            .
          </p>
        </section>
      </article>

      <footer className="mt-12 border-t border-zinc-900 pt-6 text-center text-xs text-zinc-500">
        Hevy Readiness is an unofficial companion app for Hevy. It is not affiliated with,
        endorsed by, or sponsored by Hevy.
      </footer>
    </main>
  );
}
