const SUPABASE_URL = "https://euynioacklydhodjouni.supabase.co";
const SUPABASE_KEY = "sb_publishable_HWmvMuLOtnOj7W9hfDzo2A_XLEsi6x-";

window.supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);