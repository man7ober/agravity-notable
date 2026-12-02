import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function PublicNoteNotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-md flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
        <FileQuestion className="h-6 w-6" />
      </div>
      <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
        Note not found
      </h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        This note may have been made private or deleted.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
      >
        Go home
      </Link>
    </div>
  );
}
