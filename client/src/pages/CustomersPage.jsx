import { useEffect, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore.js';
import { useThemeChart } from '../hooks/useThemeChart.js';
import { InlineAlert } from '../components/ui/InlineAlert.jsx';
import { SkeletonTable } from '../components/ui/SkeletonCard.jsx';

export default function CustomersPage() {
  const { customers, loading, error, fetchCustomers, clearError } = useDashboardStore();
  const chart = useThemeChart();

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const growthData = useMemo(() => {
    const sorted = [...customers].sort(
      (a, b) => new Date(a.created_at) - new Date(b.created_at),
    );
    let cumulative = 0;
    return sorted.map((customer, index) => {
      cumulative += 1;
      return {
        label: `C${index + 1}`,
        customers: cumulative,
        spent: Number(customer.total_spent),
      };
    });
  }, [customers]);

  const topSpenders = customers.slice(0, 8);
  const totalSpent = customers.reduce((sum, c) => sum + Number(c.total_spent), 0);

  return (
    <div>
      <h2 className="text-3xl font-semibold mb-base">Customer Insights</h2>

      <InlineAlert message={error.customers} onRetry={fetchCustomers} onDismiss={() => clearError('customers')} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div className="lg:col-span-7">
          <h3 className="text-sm uppercase tracking-wider text-on-surface-variant mb-sm">Top-Spending Customers</h3>
          {loading.customers ? (
            <SkeletonTable rows={6} />
          ) : (
            <div className="glass-card rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low">
                    {['Customer', 'Email', 'Total Spent'].map((h) => (
                      <th key={h} className="px-md py-sm text-xs uppercase text-on-surface-variant">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {topSpenders.map((customer) => (
                    <tr key={customer.id} className="border-b border-outline-variant hover:bg-surface-container-low">
                      <td className="px-md py-sm font-medium">{customer.name}</td>
                      <td className="px-md py-sm text-on-surface-variant">{customer.email}</td>
                      <td className="px-md py-sm font-semibold">${Number(customer.total_spent).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-gutter">
          <div className="glass-card p-md rounded-xl min-h-[280px]">
            <h3 className="text-sm uppercase tracking-wider text-on-surface-variant mb-md">Acquisition Trends</h3>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
                  <CartesianGrid stroke={chart.grid} vertical={false} />
                  <XAxis dataKey="label" tick={{ fill: chart.axis, fontSize: 11 }} />
                  <YAxis tick={{ fill: chart.axis, fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      background: chart.tooltipBg,
                      border: `1px solid ${chart.tooltipBorder}`,
                    }}
                  />
                  <Line type="monotone" dataKey="customers" stroke={chart.primary} strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-md rounded-xl">
            <h3 className="text-sm uppercase tracking-wider text-on-surface-variant mb-lg">Customer Composition</h3>
            <div className="space-y-sm">
              <div className="flex justify-between text-sm">
                <span>Total customers</span>
                <span className="font-bold">{customers.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Combined spend</span>
                <span className="font-bold">${totalSpent.toFixed(2)}</span>
              </div>
              <div className="h-2 rounded-full bg-surface-container overflow-hidden mt-md">
                <div className="h-full bg-primary-container w-[72%]" />
              </div>
              <p className="text-xs text-on-surface-variant">72% from top-tier spenders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
