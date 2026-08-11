import { createClient } from "@supabase/supabase-js";

// Fill these in from your Supabase project settings (Settings > API).
// Never commit real keys — use .env.local (already gitignored by Next.js).
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// createClient() throws immediately on an empty URL — even before any
// query runs — which would break the app at build/render time whenever
// Supabase isn't configured yet. lib/data.ts already checks
// isSupabaseConfigured() before calling anything in lib/queries.ts, so
// this placeholder client only exists to keep the import from crashing;
// it is never actually queried in that state.
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);
