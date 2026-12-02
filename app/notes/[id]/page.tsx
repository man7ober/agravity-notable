import { notFound, redirect } from "next/navigation";
import type { JSONContent } from "@tiptap/react";
import { getCurrentUser } from "@/lib/auth";
import { EMPTY_TIPTAP_DOC, getNoteById } from "@/lib/notes";
import { NoteWorkspace } from "@/components/NoteWorkspace";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotePage({ params }: NotePageProps) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const { id } = await params;
  const note = await getNoteById(user.id, id);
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
    <NoteWorkspace
      note={{
        id: note.id,
        title: note.title,
        contentJson: parsedContent,
        isPublic: note.isPublic,
        publicSlug: note.publicSlug,
        updatedAt: note.updatedAt,
      }}
    />
  );
}
