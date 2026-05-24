import { NextResponse } from "next/server";
import sql from "@/lib/db";

// PUT /api/items/[id] — update an item (partial update)
export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const body = await req.json();

    // Only update fields that were sent
    const fields = ["name", "brand", "qty", "price", "note", "icon", "link", "bought"];
    const updates = fields.filter((f) => f in body);

    if (updates.length === 0) {
      return NextResponse.json({ error: "No fields to update" }, { status: 400 });
    }

    // Build SET clause dynamically
    // We use a small helper to avoid N+1 queries
    for (const field of updates) {
      const val = body[field];
      if (field === "name")   await sql`UPDATE kn_items SET name   = ${val} WHERE id = ${id}`;
      if (field === "brand")  await sql`UPDATE kn_items SET brand  = ${val} WHERE id = ${id}`;
      if (field === "qty")    await sql`UPDATE kn_items SET qty    = ${val} WHERE id = ${id}`;
      if (field === "price")  await sql`UPDATE kn_items SET price  = ${val} WHERE id = ${id}`;
      if (field === "note")   await sql`UPDATE kn_items SET note   = ${val} WHERE id = ${id}`;
      if (field === "icon")   await sql`UPDATE kn_items SET icon   = ${val} WHERE id = ${id}`;
      if (field === "link")   await sql`UPDATE kn_items SET link   = ${val} WHERE id = ${id}`;
      if (field === "bought") await sql`UPDATE kn_items SET bought = ${val} WHERE id = ${id}`;
    }

    const [updated] = await sql`SELECT * FROM kn_items WHERE id = ${id}`;
    return NextResponse.json(updated);
  } catch (e) {
    console.error("[PUT /api/items/[id]]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

// DELETE /api/items/[id] — delete an item
export async function DELETE(_, { params }) {
  try {
    const { id } = await params;
    await sql`DELETE FROM kn_items WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[DELETE /api/items/[id]]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
