import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured =
	Boolean(supabaseUrl) &&
	Boolean(supabaseAnonKey) &&
	/^https?:\/\//.test(supabaseUrl as string);

const safeSupabaseUrl = isSupabaseConfigured
	? (supabaseUrl as string)
	: "https://example.supabase.co";
const safeSupabaseAnonKey = isSupabaseConfigured
	? (supabaseAnonKey as string)
	: "public-anon-key";

export const supabase = createClient(safeSupabaseUrl, safeSupabaseAnonKey);
