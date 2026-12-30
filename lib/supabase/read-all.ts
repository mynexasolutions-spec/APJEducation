import type { SupabaseClient } from "@supabase/supabase-js";

const PAGE = 1000; // Supabase returns at most this many rows at a time

/** Every row the client may see. `order` is written like "year desc,title". */
export async function readAll(db: SupabaseClient, table: string, order: string): Promise<Record<string, unknown>[]> {
  const rows: Record<string, unknown>[] = [];
  for (let from = 0; ; from += PAGE) {
    let query = db.from(table).select("*");
    for (const part of [...order.split(","), ...(table === "site_content" ? [] : ["id"])]) {
      const [column, direction] = part.split(" ");
      query = query.order(column, { ascending: direction !== "desc" });
    }
    const { data, error } = await query.range(from, from + PAGE - 1);
    if (error) throw new Error(`Could not read ${table}: ${error.message}`);
    rows.push(...data);
    if (data.length < PAGE) return rows;
  }
}
