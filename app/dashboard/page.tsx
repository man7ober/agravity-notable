import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getNoteSummariesByUser } from "@/lib/notes";
import { CreateNoteButton } from "@/components/CreateNoteButton";
import { NoteList } from "@/components/NoteList";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const notes = await getNoteSummariesByUser(user.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Your Notes
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            {notes.length === 1 ? "1 note" : `${notes.length} notes`}
          </p>
        </div>
        <CreateNoteButton />
      </div>

      <NoteList notes={notes} />
    </div>
  );
}
