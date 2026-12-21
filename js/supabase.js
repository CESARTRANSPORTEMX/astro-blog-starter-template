const SUPABASE_URL =
  "https://zqkswpezfxaiyyljmxzs.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "TU_CLAVE_PUBLICABLE";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
