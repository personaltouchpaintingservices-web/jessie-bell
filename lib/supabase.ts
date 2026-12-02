import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// The publishable key is safe in the browser: every table is protected by
// row-level security in Supabase (see supabase/schema.sql).
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;

export const SITE_BUCKET = 'site';
