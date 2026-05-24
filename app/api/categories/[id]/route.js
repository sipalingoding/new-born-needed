import { NextResponse } from "next/server";
import sql from "@/lib/db";

export async function DELETE(_, { params }) {
  try {
    const { id } = await params;
    await sql`DELETE FROM kn_items WHERE category_id = ${id}`;
    await sql`DELETE FROM kn_categories WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[DELETE /api/categories/[id]]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
