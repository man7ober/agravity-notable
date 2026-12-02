"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { JSONContent } from "@tiptap/react";
import { ArrowLeft, Check, Loader2, Save } from "lucide-react";
import { NoteEditor } from "./NoteEditor";
import { ShareToggle } from "./ShareToggle";
import { DeleteNoteButton } from "./DeleteNoteButton";
import { useToast } from "./ToastProvider";

export type NoteWorkspaceProps = {
  note: {
    id: string;
    title: string;
    contentJson: JSONContent;
    isPublic: boolean;
    publicSlug: string | null;
    updatedAt: string;
  };
};

type SaveState = "saved" | "unsaved" | "saving" | "error";

export function NoteWorkspace({ note }: NoteWorkspaceProps) {
  const { showToast } = useToast();
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState<JSONContent>(note.contentJson);
  const [saveState, setSaveState] = useState<SaveState>("saved");

  const latestTitleRef = useRef(title);
  const latestContentRef = useRef(content);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const persistChanges = useCallback(
    async (showSuccessToast = false) => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }

      setSaveState("saving");
      try {
        const res = await fetch(`/api/notes/${note.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: latestTitleRef.current,
            contentJson: latestContentRef.current,
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Failed to save note");
        }

        setSaveState("saved");
        if (showSuccessToast) {
          showToast("Note saved");
        }
      } catch (error) {
        setSaveState("error");
        showToast(
          error instanceof Error ? error.message : "Failed to save note",
          "error"
        );
      }
    },
    [note.id, showToast]
  );

  const scheduleAutoSave = useCallback(() => {
    setSaveState("unsaved");
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      void persistChanges(false);
    }, 650);
  }, [persistChanges]);

  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        void persistChanges(true);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [persistChanges]);

  function handleTitleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value;
    setTitle(next);
    latestTitleRef.current = next;
    scheduleAutoSave();
  }

  function handleContentChange(json: JSONContent) {
    setContent(json);
    latestContentRef.current = json;
    scheduleAutoSave();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Notes</span>
          </Link>

          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            {saveState === "saving" && (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            )}
            {saveState === "saved" && (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Saved</span>
              </>
            )}
            {saveState === "unsaved" && <span>Unsaved changes</span>}
            {saveState === "error" && (
              <span className="text-red-500">Save failed</span>
            )}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => void persistChanges(true)}
            disabled={saveState === "saving"}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            <Save className="h-4 w-4" />
            <span>Save</span>
          </button>

          <ShareToggle
            noteId={note.id}
            initialIsPublic={note.isPublic}
            initialPublicSlug={note.publicSlug}
          />

          <DeleteNoteButton noteId={note.id} />
        </div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Untitled note"
          aria-label="Note title"
          className="w-full bg-transparent text-3xl font-bold tracking-tight text-neutral-900 placeholder:text-neutral-400 focus:outline-none dark:text-neutral-50 dark:placeholder:text-neutral-600"
        />
      </div>

      <NoteEditor initialContent={note.contentJson} onChange={handleContentChange} />
    </div>
  );
}
