import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { setNotePublic } from "@/lib/notes";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    let body: { isPublic?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body" },
        { status: 400 }
      );
    }

    if (typeof body.isPublic !== "boolean") {
      return NextResponse.json(
        { error: "isPublic must be a boolean" },
        { status: 400 }
      );
    }

    const updated = await setNotePublic(user.id, id, body.isPublic);
    if (!updated) {
      return NextResponse.json({ error: "Note not found" }, { status: 404 });
    }

    return NextResponse.json({
      id: updated.id,
      isPublic: updated.isPublic,
      publicSlug: updated.publicSlug,
    });
  } catch (error) {
    console.error("POST /api/notes/[id]/share error:", error);
    return NextResponse.json(
      { error: "Failed to update sharing status" },
      { status: 500 }
    );
  }
}
