import { supabase } from '../lib/supabase.js';
import { deriveProductStatus } from '../lib/productStatus.js';

export async function listProducts({ search = '', category = '' } = {}) {
  let query = supabase.from('products').select('*').order('created_at', { ascending: false });

  if (category) {
    query = query.eq('category', category);
  }

  if (search) {
    query = query.or(`name.ilike.%${search}%,sku.ilike.%${search}%,category.ilike.%${search}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function createProduct(payload) {
  const status = deriveProductStatus(payload.stock);
  const { data, error } = await supabase
    .from('products')
    .insert({ ...payload, status })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateProduct(id, payload) {
  const status = deriveProductStatus(payload.stock);
  const { data, error } = await supabase
    .from('products')
    .update({ ...payload, status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteProduct(id) {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
  return { success: true };
}
