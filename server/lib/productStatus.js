const LOW_STOCK_THRESHOLD = 5;

export function deriveProductStatus(stock) {
  const value = Number(stock);
  if (value <= 0) return 'out_stock';
  if (value <= LOW_STOCK_THRESHOLD) return 'low_stock';
  return 'in_stock';
}

export function formatStatusLabel(status) {
  const map = {
    in_stock: 'In Stock',
    low_stock: 'Low Stock',
    out_stock: 'Out of Stock',
  };
  return map[status] || status;
}
