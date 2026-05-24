import { NextResponse } from "next/server";
import sql from "@/lib/db";
import { DEFAULT_CATEGORIES } from "@/lib/data";

// POST /api/reset — delete all items and re-seed from defaults
export async function POST() {
  try {
    await sql`DELETE FROM kn_items`;

    for (const cat of DEFAULT_CATEGORIES) {
      for (let i = 0; i < cat.items.length; i++) {
        const it = cat.items[i];
        await sql`
          INSERT INTO kn_items (id, category_id, name, brand, qty, price, note, icon, link, bought, sort_order)
          VALUES (${it.id}, ${cat.id}, ${it.name}, ${it.brand}, ${it.qty}, ${it.price},
                  ${it.note}, ${it.icon}, ${it.link}, false, ${i})
        `;
      }
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[POST /api/reset]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
