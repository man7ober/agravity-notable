import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import { rmSync } from "node:fs";
import path from "node:path";

const TEST_DB_PATH = path.join(process.cwd(), "data", "test-notes.db");
process.env.DATABASE_PATH = TEST_DB_PATH;

import { getDb, run } from "../lib/db";
import {
  createNote,
  deleteNote,
  getNoteById,
  getNoteByPublicSlug,
  getNoteSummariesByUser,
  setNotePublic,
  updateNote,
} from "../lib/notes";

describe("Notes repository", () => {
  const userA = "user-a";
  const userB = "user-b";

  beforeAll(() => {
    getDb();
    run(
      `INSERT OR IGNORE INTO user (id, name, email) VALUES (?, ?, ?)`,
      [userA, "Alice", "alice@example.com"]
    );
    run(
      `INSERT OR IGNORE INTO user (id, name, email) VALUES (?, ?, ?)`,
      [userB, "Bob", "bob@example.com"]
    );
  });

  afterAll(() => {
    const db = getDb();
    db.close();
    for (const suffix of ["", "-wal", "-shm"]) {
      try {
        rmSync(`${TEST_DB_PATH}${suffix}`, { force: true });
      } catch {
        // ignore cleanup errors
      }
    }
  });

  it("creates, reads, updates, shares, and deletes notes with user isolation", async () => {
    const created = await createNote(userA);
    expect(created.title).toBe("Untitled note");
    expect(created.isPublic).toBe(false);
    expect(created.publicSlug).toBeNull();
    expect(JSON.parse(created.contentJson)).toEqual({
      type: "doc",
      content: [{ type: "paragraph" }],
    });

    // User B cannot access User A's note
    expect(await getNoteById(userB, created.id)).toBeNull();
    expect(await updateNote(userB, created.id, { title: "Hacked" })).toBeNull();
    expect(await deleteNote(userB, created.id)).toBe(false);

    // User A updates note
    const updatedDoc = JSON.stringify({
      type: "doc",
      content: [
        {
          type: "heading",
          attrs: { level: 1 },
          content: [{ type: "text", text: "Hello Notable" }],
        },
      ],
    });
    const updated = await updateNote(userA, created.id, {
      title: "My First Note",
      contentJson: updatedDoc,
    });
    expect(updated?.title).toBe("My First Note");
    expect(updated?.contentJson).toBe(updatedDoc);

    // Summary list
    const summaries = await getNoteSummariesByUser(userA);
    expect(summaries.length).toBe(1);
    expect(summaries[0].title).toBe("My First Note");

    // Enable public sharing
    const shared = await setNotePublic(userA, created.id, true);
    expect(shared?.isPublic).toBe(true);
    expect(shared?.publicSlug).toBeTruthy();
    expect(shared?.publicSlug?.length).toBeGreaterThanOrEqual(16);

    const publicNote = await getNoteByPublicSlug(shared!.publicSlug!);
    expect(publicNote?.id).toBe(created.id);
    expect(publicNote?.title).toBe("My First Note");

    // Disable public sharing
    const unshared = await setNotePublic(userA, created.id, false);
    expect(unshared?.isPublic).toBe(false);
    expect(unshared?.publicSlug).toBeNull();
    expect(await getNoteByPublicSlug(shared!.publicSlug!)).toBeNull();

    // Delete note
    expect(await deleteNote(userA, created.id)).toBe(true);
    expect(await getNoteById(userA, created.id)).toBeNull();
  });
});
