import { useEffect, useMemo, useState } from 'react';
import { useDashboardStore } from '../store/useDashboardStore.js';
import { InlineAlert } from '../components/ui/InlineAlert.jsx';
import { SkeletonTable } from '../components/ui/SkeletonCard.jsx';
import ProductModal from '../components/ui/ProductModal.jsx';

const STATUS_STYLES = {
  in_stock: 'bg-primary-container/20 text-on-primary-container border-primary-container/30',
  low_stock: 'bg-error-container/20 text-error border-error-container/30',
  out_stock: 'bg-surface-container-high text-on-surface-variant border-outline-variant',
};

const STATUS_LABELS = {
  in_stock: 'In Stock',
  low_stock: 'Low Stock',
  out_stock: 'Out of Stock',
};

export default function ProductsPage() {
  const {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    clearError,
  } = useDashboardStore();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts({ search, category });
    }, 300);
    return () => clearTimeout(timer);
  }, [search, category, fetchProducts]);

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products],
  );

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const handleSubmit = async (form) => {
    if (editing) {
      await updateProduct(editing.id, form);
    } else {
      await createProduct(form);
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-lg gap-md">
        <div>
          <h1 className="text-3xl font-semibold">Products Inventory</h1>
          <p className="text-on-surface-variant mt-1">Manage catalog, stock levels, and pricing.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="bg-primary-container text-on-primary-fixed font-semibold px-md py-sm rounded-lg flex items-center gap-xs"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Add New Product
        </button>
      </div>

      <InlineAlert
        message={error.products}
        onRetry={() => fetchProducts({ search, category })}
        onDismiss={() => clearError('products')}
      />

      <div className="glass-card p-md rounded-xl mb-lg flex flex-wrap items-center gap-md">
        <div className="flex-1 min-w-[260px] relative">
          <span className="absolute left-sm top-1/2 -translate-y-1/2 material-symbols-outlined text-outline text-[20px]">search</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, SKU or category..."
            className="w-full pl-xl pr-md py-sm bg-surface-container rounded-lg border border-outline-variant"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-surface-container border border-outline-variant rounded-lg px-md py-sm"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {loading.products ? (
        <SkeletonTable rows={6} />
      ) : (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low">
                {['Product Name', 'SKU', 'Category', 'Stock', 'Price', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-md py-sm text-xs uppercase tracking-wider text-on-surface-variant">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-md py-sm font-medium">{product.name}</td>
                  <td className="px-md py-sm text-on-surface-variant">{product.sku}</td>
                  <td className="px-md py-sm">
                    <span className="px-xs py-1 rounded bg-tertiary-container text-on-tertiary-container text-[10px] font-bold uppercase">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-md py-sm">{product.stock}</td>
                  <td className="px-md py-sm font-medium">${Number(product.price).toFixed(2)}</td>
                  <td className="px-md py-sm">
                    <span className={`inline-flex items-center px-sm py-1 rounded-full text-xs font-bold border ${STATUS_STYLES[product.status]}`}>
                      {STATUS_LABELS[product.status]}
                    </span>
                  </td>
                  <td className="px-md py-sm text-right">
                    <div className="flex justify-end gap-xs opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                      <button type="button" onClick={() => openEdit(product)} className="p-xs hover:bg-primary-container/20 rounded">
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(product.id)}
                        className="p-xs hover:bg-error-container text-error rounded"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initial={editing}
      />
    </div>
  );
}
