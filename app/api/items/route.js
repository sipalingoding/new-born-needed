import { NextResponse } from "next/server";
import sql from "@/lib/db";
import { ensureSetup } from "@/lib/db-setup";
import { DEFAULT_CATEGORIES } from "@/lib/data";

// GET /api/items — return all categories with their items
export async function GET() {
  try {
    await ensureSetup();

    const [rows, userCatRows] = await Promise.all([
      sql`SELECT * FROM kn_items ORDER BY category_id, sort_order, id`,
      sql`SELECT * FROM kn_categories ORDER BY sort_order, id`,
    ]);

    const mapItems = (catId) =>
      rows
        .filter((r) => r.category_id === catId)
        .map((r) => ({
          id: r.id,
          name: r.name,
          brand: r.brand,
          qty: r.qty,
          price: r.price,
          note: r.note,
          icon: r.icon,
          link: r.link,
          bought: r.bought,
        }));

    const categories = [
      ...DEFAULT_CATEGORIES.map((cat) => ({ ...cat, items: mapItems(cat.id) })),
      ...userCatRows.map((c) => ({
        id: c.id,
        name: c.name,
        tagline: c.tagline,
        icon: c.icon,
        tint: c.tint,
        items: mapItems(c.id),
        userCreated: true,
      })),
    ];

    return NextResponse.json(categories);
  } catch (e) {
    console.error("[GET /api/items]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

// POST /api/items — add a new item
export async function POST(req) {
  try {
    const { catId, name, brand, qty, price, note, icon, link } = await req.json();

    const id = "x" + Date.now();

    // place new item after existing items in the same category
    const [{ max }] = await sql`
      SELECT COALESCE(MAX(sort_order), -1) AS max FROM kn_items WHERE category_id = ${catId}
    `;

    await sql`
      INSERT INTO kn_items (id, category_id, name, brand, qty, price, note, icon, link, bought, sort_order)
      VALUES (${id}, ${catId}, ${name}, ${brand}, ${qty}, ${price}, ${note}, ${icon}, ${link}, false, ${Number(max) + 1})
    `;

    return NextResponse.json({ id, catId, name, brand, qty, price, note, icon, link, bought: false });
  } catch (e) {
    console.error("[POST /api/items]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
