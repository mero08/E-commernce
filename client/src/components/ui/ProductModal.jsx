import { useEffect, useState } from 'react';

const emptyForm = { name: '', sku: '', category: 'Electronics', stock: 0, price: 0 };

export default function ProductModal({ open, onClose, onSubmit, initial }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (open) {
      setForm(initial || emptyForm);
    }
  }, [open, initial]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'stock' || name === 'price' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-md">
      <div className="glass-card w-full max-w-lg rounded-xl p-lg">
        <div className="flex items-center justify-between mb-md">
          <h2 className="text-xl font-semibold">{initial ? 'Edit Product' : 'Add New Product'}</h2>
          <button type="button" onClick={onClose} className="material-symbols-outlined text-on-surface-variant">
            close
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-sm">
          {['name', 'sku', 'category'].map((field) => (
            <div key={field}>
              <label className="block text-xs uppercase tracking-wider text-on-surface-variant mb-1">{field}</label>
              <input
                name={field}
                value={form[field]}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-outline-variant bg-surface-container px-sm py-xs"
              />
            </div>
          ))}
          <div className="grid grid-cols-2 gap-sm">
            <div>
              <label className="block text-xs uppercase tracking-wider text-on-surface-variant mb-1">stock</label>
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-outline-variant bg-surface-container px-sm py-xs"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-on-surface-variant mb-1">price</label>
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-outline-variant bg-surface-container px-sm py-xs"
              />
            </div>
          </div>
          <div className="flex justify-end gap-sm pt-sm">
            <button type="button" onClick={onClose} className="px-md py-xs rounded-lg border border-outline-variant">
              Cancel
            </button>
            <button type="submit" className="px-md py-xs rounded-lg bg-primary-container text-on-primary-fixed font-semibold">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
