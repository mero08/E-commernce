import express from 'express';
import cors from 'cors';
import { env } from './lib/env.js';
import { getOverview } from './routes/dashboard.js';
import {
  listProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from './routes/products.js';
import { listOrders } from './routes/orders.js';
import { listCustomers } from './routes/customers.js';

const app = express();

app.use(cors({ origin: env.clientOrigin }));
app.use(express.json());

function sendError(res, error, status = 500) {
  console.error(error);
  res.status(status).json({ error: error.message || 'Internal server error' });
}

app.get('/api/dashboard/overview', async (req, res) => {
  try {
    res.json(await getOverview());
  } catch (error) {
    sendError(res, error);
  }
});

app.get('/api/products', async (req, res) => {
  try {
    res.json(await listProducts({ search: req.query.search, category: req.query.category }));
  } catch (error) {
    sendError(res, error);
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const { name, sku, category, stock, price } = req.body;
    if (!name || !sku || !category || stock == null || price == null) {
      return res.status(400).json({ error: 'Missing required product fields' });
    }
    res.status(201).json(
      await createProduct({
        name,
        sku,
        category,
        stock: Number(stock),
        price: Number(price),
      }),
    );
  } catch (error) {
    sendError(res, error, error.code === '23505' ? 409 : 500);
  }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    const { name, sku, category, stock, price } = req.body;
    if (!name || !sku || !category || stock == null || price == null) {
      return res.status(400).json({ error: 'Missing required product fields' });
    }
    res.json(
      await updateProduct(req.params.id, {
        name,
        sku,
        category,
        stock: Number(stock),
        price: Number(price),
      }),
    );
  } catch (error) {
    sendError(res, error, error.code === '23505' ? 409 : 500);
  }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    res.json(await deleteProduct(req.params.id));
  } catch (error) {
    sendError(res, error);
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    res.json(await listOrders());
  } catch (error) {
    sendError(res, error);
  }
});

app.get('/api/customers', async (req, res) => {
  try {
    res.json(await listCustomers());
  } catch (error) {
    sendError(res, error);
  }
});

const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Stop the other process or set PORT in server/.env`);
    process.exit(1);
  }
  throw err;
});
