import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function createSupabaseBrowserClient() {
  if (!url || !anonKey) throw new Error('尚未配置 Supabase，请先设置环境变量。');
  return createClient(url, anonKey);
}
