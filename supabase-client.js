import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

// Public project credentials (safe for browser use; protected by Row Level Security)
export const SUPABASE_URL = 'https://vkjwoeikkcmtzgfuqoiz.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_j_yDE_CpefAcuzVJpTidlA__cusKakx';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
