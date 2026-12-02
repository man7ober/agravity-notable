"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Globe, Lock } from "lucide-react";
import { useToast } from "./ToastProvider";

export type ShareToggleProps = {
  noteId: string;
  initialIsPublic: boolean;
  initialPublicSlug: string | null;
};

export function ShareToggle({
  noteId,
  initialIsPublic,
  initialPublicSlug,
}: ShareToggleProps) {
  const { showToast } = useToast();
  const [isPublic, setIsPublic] = useState(initialIsPublic);
  const [publicSlug, setPublicSlug] = useState(initialPublicSlug);
  const [updating, setUpdating] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleToggle() {
    const nextValue = !isPublic;
    setUpdating(true);
    try {
      const res = await fetch(`/api/notes/${noteId}/share`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublic: nextValue }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to update sharing status");
      }

      const data: { isPublic: boolean; publicSlug: string | null } =
        await res.json();
      setIsPublic(data.isPublic);
      setPublicSlug(data.publicSlug);
      showToast(
        data.isPublic
          ? "Public link enabled"
          : "Public sharing disabled"
      );
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : "Failed to update sharing status",
        "error"
      );
    } finally {
      setUpdating(false);
    }
  }

  async function handleCopy() {
    if (!publicSlug) return;
    const url = `${window.location.origin}/p/${publicSlug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      showToast("Public link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast("Could not copy link", "error");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleToggle}
        disabled={updating}
        role="switch"
        aria-checked={isPublic}
        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-50 ${
          isPublic
            ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950"
            : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
        }`}
      >
        {isPublic ? (
          <Globe className="h-4 w-4" />
        ) : (
          <Lock className="h-4 w-4" />
        )}
        <span>
          {updating ? "Updating..." : isPublic ? "Public" : "Private"}
        </span>
      </button>

      {isPublic && publicSlug && (
        <div className="flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1 text-xs dark:border-neutral-800 dark:bg-neutral-900">
          <span className="max-w-[180px] truncate font-mono text-neutral-600 dark:text-neutral-400">
            /p/{publicSlug}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            title="Copy public URL"
            aria-label="Copy public URL"
            className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
          <a
            href={`/p/${publicSlug}`}
            target="_blank"
            rel="noopener noreferrer"
            title="Open public note"
            aria-label="Open public note"
            className="rounded p-1 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}
