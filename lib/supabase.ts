import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  if (!cached) {
    cached = createClient(url, key, { auth: { persistSession: false } });
  }
  return cached;
}

// Backwards-compatible export — returns null if env not set (e.g. during Vercel build).
export const supabaseAdmin = {
  from(table: string) {
    const client = getSupabaseAdmin();
    if (!client) {
      throw new Error("Supabase not configured");
    }
    return client.from(table);
  },
};
