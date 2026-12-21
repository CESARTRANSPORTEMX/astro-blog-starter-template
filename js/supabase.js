const SUPABASE_URL =
  "https://zqkswpezfxaiyyljmxzs.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_XMUk_M1wXrSsYxGdwUU-eQ_R67Xp709";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
