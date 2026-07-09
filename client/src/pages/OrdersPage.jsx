import { useEffect } from 'react';
import { useDashboardStore } from '../store/useDashboardStore.js';
import { InlineAlert } from '../components/ui/InlineAlert.jsx';
import { SkeletonTable } from '../components/ui/SkeletonCard.jsx';

const STATUS_PILL = {
  delivered: 'bg-primary-container/20 text-on-primary-container border-primary/30',
  processing: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-200 dark:border-blue-800',
  cancelled: 'bg-error-container/30 text-error border-error/30',
};

const STATUS_LABEL = {
  delivered: 'Delivered',
  processing: 'Processing',
  cancelled: 'Cancelled',
};

export default function OrdersPage() {
  const { orders, loading, error, fetchOrders, clearError } = useDashboardStore();

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const totalOrders = orders.length;
  const processingCount = orders.filter((o) => o.status === 'processing').length;
  const completedCount = orders.filter((o) => o.status === 'delivered').length;

  return (
    <div>
      <div className="mb-lg">
        <h1 className="text-3xl font-semibold">Orders &amp; Transactions</h1>
        <p className="text-on-surface-variant mt-1">Manage customer purchases and monitor fulfillment status.</p>
      </div>

      <InlineAlert message={error.orders} onRetry={fetchOrders} onDismiss={() => clearError('orders')} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-lg">
        {[
          { label: 'Total Orders', value: totalOrders },
          { label: 'Processing', value: processingCount },
          { label: 'Completed Orders', value: completedCount },
        ].map((card) => (
          <div key={card.label} className="glass-card rounded-xl p-md">
            <p className="text-xs uppercase tracking-wider text-on-surface-variant">{card.label}</p>
            <h2 className="text-2xl font-semibold mt-1">{card.value}</h2>
          </div>
        ))}
      </div>

      {loading.orders ? (
        <SkeletonTable rows={6} />
      ) : (
        <div className="glass-card rounded-xl overflow-x-auto">
          <div className="px-md py-sm border-b border-outline-variant">
            <h3 className="text-sm font-medium">Recent Transactions</h3>
          </div>
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                {['Order ID', 'Customer Name', 'Total', 'Payment', 'Status', 'Date'].map((h) => (
                  <th key={h} className="px-md py-md text-xs uppercase tracking-wider text-on-surface-variant">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-surface-container-low transition-colors border-b border-outline-variant">
                  <td className="px-md py-sm font-mono text-sm">{order.id.slice(0, 8)}</td>
                  <td className="px-md py-sm">{order.customer_name}</td>
                  <td className="px-md py-sm font-medium">${Number(order.total_price).toFixed(2)}</td>
                  <td className="px-md py-sm text-on-surface-variant">{order.payment_method}</td>
                  <td className="px-md py-sm">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${STATUS_PILL[order.status]}`}>
                      {STATUS_LABEL[order.status]}
                    </span>
                  </td>
                  <td className="px-md py-sm text-on-surface-variant text-sm">
                    {new Date(order.created_at).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
