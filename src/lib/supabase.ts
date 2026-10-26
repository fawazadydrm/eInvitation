import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Supabase browser client.
 *
 * The anon key is public by design - Row Level Security and the
 * `security definer` RPCs in `supabase/migrations/0001_init.sql` are what
 * protect the data.
 *
 * If the environment variables are missing we return `null` instead of
 * throwing, so the site still renders while the credentials are being set up.
 * `wishes.ts` then transparently falls back to a local (localStorage) store.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: { persistSession: false },
    })
  : null;
