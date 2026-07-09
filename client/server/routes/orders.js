import { getSupabase } from '../lib/supabase.js';

export async function listOrders() {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from('orders')
    .select(`
      id,
      customer_id,
      total_price,
      status,
      payment_method,
      created_at,
      customers ( name )
    `)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map((order) => ({
    id: order.id,
    customer_id: order.customer_id,
    customer_name: order.customers?.name || 'Unknown',
    total_price: Number(order.total_price),
    status: order.status,
    payment_method: order.payment_method,
    created_at: order.created_at,
  }));
}
