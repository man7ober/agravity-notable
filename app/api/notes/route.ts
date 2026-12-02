import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { createNote, getNoteSummariesByUser } from "@/lib/notes";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const notes = await getNoteSummariesByUser(user.id);
    return NextResponse.json(notes);
  } catch (error) {
    console.error("GET /api/notes error:", error);
    return NextResponse.json(
      { error: "Failed to load notes" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let body: { title?: unknown; contentJson?: unknown } = {};
    try {
      const text = await request.text();
      if (text) {
        body = JSON.parse(text);
      }
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body" },
        { status: 400 }
      );
    }

    const title = typeof body.title === "string" ? body.title : undefined;
    let contentJson: string | undefined;
    if (body.contentJson !== undefined) {
      contentJson =
        typeof body.contentJson === "string"
          ? body.contentJson
          : JSON.stringify(body.contentJson);
    }

    const note = await createNote(user.id, { title, contentJson });
    return NextResponse.json(note, { status: 201 });
  } catch (error) {
    console.error("POST /api/notes error:", error);
    return NextResponse.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}
