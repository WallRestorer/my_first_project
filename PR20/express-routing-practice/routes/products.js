const express = require('express');
const router = express.Router();

let products = [
  { id: 1, name: 'Ноутбук', price: 50000, category: 'electronics', inStock: true },
  { id: 2, name: 'Смартфон', price: 30000, category: 'electronics', inStock: true },
  { id: 3, name: 'Книга', price: 500, category: 'books', inStock: false },
  { id: 4, name: 'Наушники', price: 4000, category: 'electronics', inStock: true }
];

router.param('id', (req, res, next, rawId) => {
  const parsed = Number(rawId);
  if (!Number.isInteger(parsed) || parsed < 1) {
    return res.status(400).json({ error: 'ID должен быть положительным числом' });
  }
  req.productId = parsed;
  next();
});

// GET /api/products?category=&inStock=&minPrice=&maxPrice=
router.get('/', (req, res) => {
  const { category, inStock, minPrice, maxPrice } = req.query;
  let result = products;

  if (category) result = result.filter(p => p.category === category);
  if (inStock !== undefined) result = result.filter(p => p.inStock === (inStock === 'true'));
  if (minPrice) result = result.filter(p => p.price >= Number(minPrice));
  if (maxPrice) result = result.filter(p => p.price <= Number(maxPrice));

  res.json({ count: result.length, items: result });
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.productId);
  if (!product) return res.status(404).json({ error: 'Товар не найден' });
  res.json({ item: product });
});

// POST /api/products
router.post('/', (req, res) => {
  const { name, price, category, inStock = true } = req.body || {};

  if (!name || price === undefined || !category) {
    return res.status(400).json({ error: 'Нужны name, price и category' });
  }
  if (Number.isNaN(Number(price)) || Number(price) < 0) {
    return res.status(400).json({ error: 'price должен быть числом ≥ 0' });
  }

  const created = {
    id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    price: Number(price),
    category,
    inStock: Boolean(inStock),
    createdAt: new Date().toISOString()
  };

  products.push(created);
  res.status(201).json({ message: 'Создано', item: created });
});

module.exports = router;