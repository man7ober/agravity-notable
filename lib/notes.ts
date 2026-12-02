import { nanoid } from "nanoid";
import { get, query, run } from "./db";

export type Note = {
  id: string;
  userId: string;
  title: string;
  contentJson: string;
  isPublic: boolean;
  publicSlug: string | null;
  createdAt: string;
  updatedAt: string;
};

export type NoteListItem = {
  id: string;
  title: string;
  isPublic: boolean;
  publicSlug: string | null;
  createdAt: string;
  updatedAt: string;
};

type NoteRow = {
  id: string;
  user_id: string;
  title: string;
  content_json: string;
  is_public: number;
  public_slug: string | null;
  created_at: string;
  updated_at: string;
};

export const EMPTY_TIPTAP_DOC = JSON.stringify({
  type: "doc",
  content: [{ type: "paragraph" }],
});

function mapRowToNote(row: NoteRow): Note {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    contentJson: row.content_json,
    isPublic: row.is_public === 1,
    publicSlug: row.public_slug,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function createNote(
  userId: string,
  data: { title?: string; contentJson?: string } = {}
): Promise<Note> {
  const id = nanoid();
  const now = new Date().toISOString();
  const title = data.title?.trim() || "Untitled note";
  const contentJson = data.contentJson || EMPTY_TIPTAP_DOC;

  run(
    `INSERT INTO notes (id, user_id, title, content_json, is_public, public_slug, created_at, updated_at)
     VALUES (?, ?, ?, ?, 0, NULL, ?, ?)`,
    [id, userId, title, contentJson, now, now]
  );

  return {
    id,
    userId,
    title,
    contentJson,
    isPublic: false,
    publicSlug: null,
    createdAt: now,
    updatedAt: now,
  };
}

export async function getNoteById(
  userId: string,
  noteId: string
): Promise<Note | null> {
  const row = get<NoteRow>(
    `SELECT id, user_id, title, content_json, is_public, public_slug, created_at, updated_at
     FROM notes
     WHERE id = ? AND user_id = ?`,
    [noteId, userId]
  );
  return row ? mapRowToNote(row) : null;
}

export async function getNotesByUser(userId: string): Promise<Note[]> {
  const rows = query<NoteRow>(
    `SELECT id, user_id, title, content_json, is_public, public_slug, created_at, updated_at
     FROM notes
     WHERE user_id = ?
     ORDER BY updated_at DESC`,
    [userId]
  );
  return rows.map(mapRowToNote);
}

export async function getNoteSummariesByUser(
  userId: string
): Promise<NoteListItem[]> {
  const rows = query<Omit<NoteRow, "content_json" | "user_id">>(
    `SELECT id, title, is_public, public_slug, created_at, updated_at
     FROM notes
     WHERE user_id = ?
     ORDER BY updated_at DESC`,
    [userId]
  );
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    isPublic: row.is_public === 1,
    publicSlug: row.public_slug,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));
}

export async function updateNote(
  userId: string,
  noteId: string,
  data: Partial<{ title: string; contentJson: string }>
): Promise<Note | null> {
  const existing = await getNoteById(userId, noteId);
  if (!existing) {
    return null;
  }

  const nextTitle =
    data.title !== undefined
      ? data.title.trim() || "Untitled note"
      : existing.title;
  const nextContentJson =
    data.contentJson !== undefined ? data.contentJson : existing.contentJson;
  const now = new Date().toISOString();

  run(
    `UPDATE notes
     SET title = ?, content_json = ?, updated_at = ?
     WHERE id = ? AND user_id = ?`,
    [nextTitle, nextContentJson, now, noteId, userId]
  );

  return {
    ...existing,
    title: nextTitle,
    contentJson: nextContentJson,
    updatedAt: now,
  };
}

export async function deleteNote(
  userId: string,
  noteId: string
): Promise<boolean> {
  const result = run(`DELETE FROM notes WHERE id = ? AND user_id = ?`, [
    noteId,
    userId,
  ]);
  return result.changes > 0;
}

export async function setNotePublic(
  userId: string,
  noteId: string,
  isPublic: boolean
): Promise<Note | null> {
  const existing = await getNoteById(userId, noteId);
  if (!existing) {
    return null;
  }

  const nextIsPublic = isPublic ? 1 : 0;
  const nextSlug = isPublic ? existing.publicSlug || nanoid(16) : null;
  const now = new Date().toISOString();

  run(
    `UPDATE notes
     SET is_public = ?, public_slug = ?, updated_at = ?
     WHERE id = ? AND user_id = ?`,
    [nextIsPublic, nextSlug, now, noteId, userId]
  );

  return {
    ...existing,
    isPublic,
    publicSlug: nextSlug,
    updatedAt: now,
  };
}

export async function getNoteByPublicSlug(slug: string): Promise<Note | null> {
  const row = get<NoteRow>(
    `SELECT id, user_id, title, content_json, is_public, public_slug, created_at, updated_at
     FROM notes
     WHERE public_slug = ? AND is_public = 1`,
    [slug]
  );
  return row ? mapRowToNote(row) : null;
}
