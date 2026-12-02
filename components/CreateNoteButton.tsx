"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Plus } from "lucide-react";
import { useToast } from "./ToastProvider";

export function CreateNoteButton() {
  const router = useRouter();
  const { showToast } = useToast();
  const [creating, setCreating] = useState(false);

  async function handleCreate() {
    setCreating(true);
    try {
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to create note");
      }

      const note = await res.json();
      router.push(`/notes/${note.id}`);
    } catch (error) {
      showToast(
        error instanceof Error ? error.message : "Failed to create note",
        "error"
      );
      setCreating(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCreate}
      disabled={creating}
      className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
    >
      <Plus className="h-4 w-4" />
      <span>{creating ? "Creating..." : "Create note"}</span>
    </button>
  );
}
