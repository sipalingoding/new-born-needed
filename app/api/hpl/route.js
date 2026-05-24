import { NextResponse } from "next/server";
import sql from "@/lib/db";
import { ensureSetup } from "@/lib/db-setup";
import { getDefaultHpl } from "@/lib/data";

export async function GET() {
  try {
    await ensureSetup();
    const rows = await sql`SELECT value FROM kn_settings WHERE key = 'hpl'`;
    const hpl = rows[0]?.value ?? getDefaultHpl();
    return NextResponse.json({ hpl });
  } catch (e) {
    console.error("[GET /api/hpl]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { hpl } = await req.json();
    await sql`
      INSERT INTO kn_settings (key, value) VALUES ('hpl', ${hpl})
      ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
    `;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[PUT /api/hpl]", e);
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
