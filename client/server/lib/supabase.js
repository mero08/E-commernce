import { createClient } from '@supabase/supabase-js';
import { getEnv } from './env.js';

let client;

export function getSupabase() {
  if (!client) {
    const { supabaseUrl, supabaseKey } = getEnv();
    client = createClient(supabaseUrl, supabaseKey);
  }
  return client;
}
