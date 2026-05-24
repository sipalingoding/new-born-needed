import { NextResponse } from "next/server";
import sql from "@/lib/db";
import { ensureSetup } from "@/lib/db-setup";

export async function GET() {
  try {
    await ensureSetup();
    const rows = await sql`SELECT * FROM kn_categories ORDER BY sort_order, id`;
    return NextResponse.json(rows);
  } catch (e) {
    console.error("[GET /api/categories]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { name, tagline, icon, tint } = await req.json();
    const id = "cat_" + Date.now();
    const [{ max }] = await sql`
      SELECT COALESCE(MAX(sort_order), -1) AS max FROM kn_categories
    `;
    await sql`
      INSERT INTO kn_categories (id, name, tagline, icon, tint, sort_order)
      VALUES (${id}, ${name}, ${tagline || ""}, ${icon || "star"}, ${tint || "#B8A88A"}, ${Number(max) + 1})
    `;
    return NextResponse.json({ id, name, tagline: tagline || "", icon: icon || "star", tint: tint || "#B8A88A", items: [] });
  } catch (e) {
    console.error("[POST /api/categories]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
