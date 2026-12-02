import { NextResponse } from "next/server";
import { getNoteByPublicSlug } from "@/lib/notes";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const note = await getNoteByPublicSlug(slug);
    if (!note) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    let contentJson: unknown = note.contentJson;
    try {
      contentJson = JSON.parse(note.contentJson);
    } catch {
      // keep raw if somehow not JSON
    }

    return NextResponse.json({
      title: note.title,
      contentJson,
    });
  } catch (error) {
    console.error("GET /api/public-notes/[slug] error:", error);
    return NextResponse.json(
      { error: "Failed to load public note" },
      { status: 500 }
    );
  }
}
