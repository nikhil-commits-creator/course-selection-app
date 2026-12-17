import { pool } from "@/lib/db";

export async function GET() {
  try {
    const { rows } = await pool.query("select now() as now");
    return Response.json({ ok: true, now: rows[0].now });
  } catch {
    return Response.json({ ok: false }, { status: 500 });
  }
}
