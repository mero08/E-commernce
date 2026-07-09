import { getSupabase } from '../lib/supabase.js';
import { overviewFixtures } from '../fixtures/overview.js';

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function buildSalesTrends(orders) {
  const totals = Array(7).fill(0);

  for (const order of orders) {
    const day = new Date(order.created_at).getDay();
    totals[day] += Number(order.total_price);
  }

  const max = Math.max(...totals, 1);

  return DAY_LABELS.map((day, index) => ({
    day,
    sales: Math.round(totals[index]),
    highlight: totals[index] === max && totals[index] > 0,
  }));
}

export async function getOverview() {
  const supabase = getSupabase();
  const { data: orders, error } = await supabase
    .from('orders')
    .select('total_price, status, created_at')
    .neq('status', 'cancelled');

  if (error) throw error;

  const totalSales = (orders || []).reduce(
    (sum, order) => sum + Number(order.total_price),
    0,
  );

  return {
    stats: {
      totalSales: Number(totalSales.toFixed(2)),
      activeCampaigns: overviewFixtures.activeCampaigns,
      growthRate: overviewFixtures.growthRate,
    },
    weeklyEngagement: overviewFixtures.weeklyEngagement,
    salesTrends: buildSalesTrends(orders || []),
    gadgetGalaxy: overviewFixtures.gadgetGalaxy,
    productPerformance: overviewFixtures.productPerformance,
  };
}
