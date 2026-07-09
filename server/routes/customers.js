import { supabase } from '../lib/supabase.js';

export async function listCustomers() {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('total_spent', { ascending: false });

  if (error) throw error;
  return data;
}
