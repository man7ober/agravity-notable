import Link from "next/link";
import { ArrowRight, Code2, Globe, Lock, Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";

export default async function LandingPage() {
  const user = await getCurrentUser();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-slate-50">
          Write clearly. Share effortlessly.
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-slate-400">
          Notable is a fast, minimal workspace for your ideas, technical notes,
          and drafts. Format with headings, lists, and code blocks — and publish
          any note with a single click.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {user ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : (
            <>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                <span>Get started</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-slate-700/80 dark:bg-[#181b22] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <span>Log in</span>
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#181b22]">
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 dark:bg-slate-800 dark:text-slate-300">
            <Code2 className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-neutral-900 dark:text-slate-100">
            Rich-text &amp; code
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-slate-400">
            Keyboard-friendly TipTap editor with headings, bullet lists, inline
            code, code blocks, and dividers.
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#181b22]">
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 dark:bg-slate-800 dark:text-slate-300">
            <Globe className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-neutral-900 dark:text-slate-100">
            One-click public links
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-slate-400">
            Toggle sharing on or off anytime. Anyone with the link can read your
            formatted note without signing in.
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#181b22]">
          <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700 dark:bg-slate-800 dark:text-slate-300">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="font-semibold text-neutral-900 dark:text-slate-100">
            Private by default
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-slate-400">
            Your notes are scoped to your account in local SQLite storage with
            instant saves.
          </p>
        </div>
      </div>
    </div>
  );
}
