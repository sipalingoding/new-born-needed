import sql from "./db";
import { DEFAULT_CATEGORIES } from "./data";

export async function ensureSetup() {
  await sql`
    CREATE TABLE IF NOT EXISTS kn_categories (
      id         TEXT PRIMARY KEY,
      name       TEXT    NOT NULL,
      tagline    TEXT    NOT NULL DEFAULT '',
      icon       TEXT    NOT NULL DEFAULT 'star',
      tint       TEXT    NOT NULL DEFAULT '#B8A88A',
      sort_order INTEGER NOT NULL DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS kn_items (
      id          TEXT PRIMARY KEY,
      category_id TEXT    NOT NULL,
      name        TEXT    NOT NULL,
      brand       TEXT    NOT NULL DEFAULT '—',
      qty         INTEGER NOT NULL DEFAULT 1,
      price       INTEGER NOT NULL DEFAULT 0,
      note        TEXT    NOT NULL DEFAULT '',
      icon        TEXT    NOT NULL DEFAULT 'star',
      link        TEXT    NOT NULL DEFAULT '',
      bought      BOOLEAN NOT NULL DEFAULT false,
      sort_order  INTEGER NOT NULL DEFAULT 0
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS kn_settings (
      key   TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )
  `;

  // Seed default items if the table is empty
  const [{ count }] = await sql`SELECT COUNT(*) AS count FROM kn_items`;
  if (Number(count) > 0) return;

  for (const cat of DEFAULT_CATEGORIES) {
    for (let i = 0; i < cat.items.length; i++) {
      const it = cat.items[i];
      await sql`
        INSERT INTO kn_items (id, category_id, name, brand, qty, price, note, icon, link, bought, sort_order)
        VALUES (${it.id}, ${cat.id}, ${it.name}, ${it.brand}, ${it.qty}, ${it.price},
                ${it.note}, ${it.icon}, ${it.link}, ${it.bought}, ${i})
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }
}
