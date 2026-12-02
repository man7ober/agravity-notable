import Link from "next/link";
import { FileText, Globe, Lock } from "lucide-react";

export type NoteListProps = {
  notes: {
    id: string;
    title: string;
    updatedAt: string;
    isPublic: boolean;
  }[];
};

function formatDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function NoteList({ notes }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-neutral-300 bg-white p-12 text-center dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
          <FileText className="h-5 w-5" />
        </div>
        <h2 className="text-base font-medium text-neutral-900 dark:text-neutral-100">
          No notes yet
        </h2>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Create your first note to start writing.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <Link
          key={note.id}
          href={`/notes/${note.id}`}
          className="group flex flex-col justify-between rounded-xl border border-neutral-200/80 bg-white p-5 shadow-xs transition-all hover:border-neutral-300 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="line-clamp-2 font-semibold text-neutral-900 group-hover:text-neutral-700 dark:text-neutral-100 dark:group-hover:text-neutral-300">
                {note.title || "Untitled note"}
              </h3>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-neutral-100 dark:border-neutral-800/80">
            <span className="text-xs text-neutral-500 dark:text-neutral-400">
              {formatDate(note.updatedAt)}
            </span>
            {note.isPublic ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Globe className="h-3 w-3" />
                Public
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                <Lock className="h-3 w-3" />
                Private
              </span>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
