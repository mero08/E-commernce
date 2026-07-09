import {
  listProducts,
  createProduct,
} from '../../server/routes/products.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const data = await listProducts({
        search: req.query.search,
        category: req.query.category,
      });
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const { name, sku, category, stock, price } = req.body;
      if (!name || !sku || !category || stock == null || price == null) {
        return res.status(400).json({ error: 'Missing required product fields' });
      }
      const data = await createProduct({
        name,
        sku,
        category,
        stock: Number(stock),
        price: Number(price),
      });
      return res.status(201).json(data);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}
