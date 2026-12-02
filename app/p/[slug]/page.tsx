import { notFound } from "next/navigation";
import type { JSONContent } from "@tiptap/react";
import { EMPTY_TIPTAP_DOC, getNoteByPublicSlug } from "@/lib/notes";
import { PublicNoteViewer } from "@/components/PublicNoteViewer";

type PublicNotePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PublicNotePage({ params }: PublicNotePageProps) {
  const { slug } = await params;
  const note = await getNoteByPublicSlug(slug);

  if (!note) {
    notFound();
  }

  let parsedContent: JSONContent;
  try {
    parsedContent = JSON.parse(note.contentJson);
  } catch {
    parsedContent = JSON.parse(EMPTY_TIPTAP_DOC);
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="rounded-xl border border-neutral-200/80 bg-white p-6 shadow-xs sm:p-10 dark:border-neutral-800 dark:bg-neutral-900">
        <header className="mb-8 border-b border-neutral-100 pb-6 dark:border-neutral-800">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-50">
            {note.title || "Untitled note"}
          </h1>
        </header>

        <PublicNoteViewer content={parsedContent} />
      </div>
    </article>
  );
}
