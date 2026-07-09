import { useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore.js';
import { useThemeChart } from '../hooks/useThemeChart.js';
import { InlineAlert } from '../components/ui/InlineAlert.jsx';
import { SkeletonCard } from '../components/ui/SkeletonCard.jsx';

function formatCurrency(value) {
  if (value >= 1000) return `$ ${(value / 1000).toFixed(1)}K`;
  return `$ ${Number(value).toFixed(0)}`;
}

export default function OverviewPage() {
  const { overview, loading, error, fetchOverview, clearError } = useDashboardStore();
  const chart = useThemeChart();

  useEffect(() => {
    fetchOverview();
  }, [fetchOverview]);

  if (loading.overview) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} className={i === 3 ? 'md:col-span-8' : i < 3 ? 'md:col-span-4' : 'md:col-span-4'} />
        ))}
      </div>
    );
  }

  return (
    <div>
      <InlineAlert
        message={error.overview}
        onRetry={fetchOverview}
        onDismiss={() => clearError('overview')}
      />
      <div className="flex flex-col md:flex-row justify-between items-end mb-lg gap-md">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <div className="flex gap-md mt-sm border-b border-outline-variant">
            {['All', 'Accounting', 'Logistics', 'Engagement'].map((tab, i) => (
              <button
                key={tab}
                type="button"
                className={`pb-1 px-1 text-sm ${i === 0 ? 'border-b-2 border-on-surface font-bold' : 'text-on-surface-variant'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-sm">
          <div className="flex items-center bg-surface-container px-sm py-xs rounded-lg gap-xs border border-outline-variant text-sm">
            Weekly <span className="material-symbols-outlined text-[18px]">expand_more</span>
          </div>
          <button type="button" className="bg-primary-container text-on-primary-fixed p-xs rounded-lg">
            <span className="material-symbols-outlined">filter_list</span>
          </button>
        </div>
      </div>

      {overview && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-4 glass-card p-md rounded-xl flex flex-col justify-between min-h-[220px]">
            <span className="text-on-surface-variant text-sm">Total Sales</span>
            <h2 className="text-3xl font-bold mt-sm">{formatCurrency(overview.stats.totalSales)}</h2>
            <div className="mt-md h-12 w-full flex items-center gap-[2px]">
              <div className="h-full bg-primary-container w-[65%] rounded-l-md" />
              <div className="h-full bg-surface-container w-[35%] rounded-r-md diagonal-stripes border-l border-outline" />
            </div>
          </div>

          <div className="md:col-span-3 bg-primary-container p-md rounded-xl flex flex-col justify-between min-h-[220px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 diagonal-stripes opacity-30 -mr-8 -mt-8 rotate-12" />
            <span className="text-on-primary-fixed text-sm font-bold z-10">Active Campaign</span>
            <h3 className="text-[40px] font-black text-on-primary-fixed leading-tight z-10">{overview.stats.activeCampaigns}</h3>
            <p className="text-on-primary-fixed text-sm opacity-80 z-10">Total active Campaign</p>
          </div>

          <div className="md:col-span-5 glass-card p-md rounded-xl flex flex-col min-h-[220px]">
            <span className="text-on-surface-variant text-sm">Weekly Engagement</span>
            <div className="flex flex-1 items-center justify-between mt-sm">
              <div className="space-y-sm">
                {overview.weeklyEngagement.map((item) => (
                  <div key={item.name} className="flex items-center gap-xs text-sm">
                    <span className="w-3 h-3 rounded-full bg-primary-container" />
                    {item.name}
                  </div>
                ))}
              </div>
              <div className="w-32 h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={overview.weeklyEngagement}
                      dataKey="value"
                      innerRadius={35}
                      outerRadius={50}
                      startAngle={90}
                      endAngle={-270}
                    >
                      <Cell fill={chart.primary} />
                      <Cell fill={chart.secondary} />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="md:col-span-8 glass-card p-md rounded-xl min-h-[400px] flex flex-col">
            <h3 className="text-sm text-on-surface-variant mb-md">Sales Trends Overview</h3>
            <div className="flex-1 min-h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={overview.salesTrends}>
                  <CartesianGrid stroke={chart.grid} vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: chart.axis, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: chart.axis, fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: chart.tooltipBg,
                      border: `1px solid ${chart.tooltipBorder}`,
                      borderRadius: 8,
                    }}
                  />
                  <Bar dataKey="sales" fill={chart.primary} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter">
            <div className="glass-card p-md rounded-xl min-h-[250px] flex flex-col">
              <span className="text-on-surface-variant text-xs">Active Campaigns</span>
              <h4 className="text-lg font-semibold mt-xs">Gadget Galaxy</h4>
              <div className="flex-1 min-h-[140px] mt-md">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={overview.gadgetGalaxy}>
                    <CartesianGrid stroke={chart.grid} vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: chart.axis, fontSize: 10 }} />
                    <YAxis hide />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke={chart.primary} strokeWidth={2} dot={{ fill: chart.primary }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-md rounded-xl flex flex-col gap-md">
              <h4 className="text-sm text-on-surface-variant">Product Performance</h4>
              <div className="grid grid-cols-2 gap-sm">
                {overview.productPerformance.map((product) => (
                  <div key={product.id} className="bg-surface-container rounded-lg p-sm text-center">
                    <p className="text-[10px] font-bold">{product.name}</p>
                    <p className="text-sm font-semibold mt-1">{product.sales} sales</p>
                  </div>
                ))}
              </div>
              <div className="pt-sm border-t border-outline-variant">
                <span className="text-primary font-bold text-sm">+ {overview.stats.growthRate}% Growth</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
