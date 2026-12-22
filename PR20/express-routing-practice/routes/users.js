const express = require('express');
const router = express.Router();

let users = [
  { id: 1, name: 'Иван Иванов', email: 'ivan@example.com', role: 'user' },
  { id: 2, name: 'Петр Петров', email: 'petr@example.com', role: 'admin' },
  { id: 3, name: 'Мария Сидорова', email: 'maria@example.com', role: 'user' }
];

// Проверка ID из URL до попадания в обработчик
router.param('id', (req, res, next, rawId) => {
  const parsed = Number(rawId);
  if (!Number.isInteger(parsed) || parsed < 1) {
    return res.status(400).json({ error: 'ID должен быть положительным числом' });
  }
  req.userId = parsed;
  next();
});

// GET /api/users — список с фильтрами ?role=...&search=...
router.get('/', (req, res) => {
  const { role, search } = req.query;
  let result = users;

  if (role) result = result.filter(u => u.role === role);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(u => u.name.toLowerCase().includes(q));
  }

  res.json({ count: result.length, items: result });
});

// GET /api/users/:id
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
  res.json({ item: user });
});

// POST /api/users
router.post('/', (req, res) => {
  const { name, email, role = 'user' } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: 'Нужно указать name и email' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Некорректный email' });
  }
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ error: 'Такой email уже занят' });
  }

  const created = {
    id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
    name,
    email,
    role,
    createdAt: new Date().toISOString()
  };

  users.push(created);
  res.status(201).json({ message: 'Создано', item: created });
});

// PUT /api/users/:id
router.put('/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === req.userId);
  if (idx === -1) return res.status(404).json({ error: 'Пользователь не найден' });

  const { name, email, role } = req.body || {};

  if (email && users.some(u => u.email.toLowerCase() === email.toLowerCase() && u.id !== req.userId)) {
    return res.status(409).json({ error: 'Такой email уже занят' });
  }

  users[idx] = {
    ...users[idx],
    ...(name && { name }),
    ...(email && { email }),
    ...(role && { role }),
    updatedAt: new Date().toISOString()
  };

  res.json({ message: 'Обновлено', item: users[idx] });
});

// DELETE /api/users/:id
router.delete('/:id', (req, res) => {
  const idx = users.findIndex(u => u.id === req.userId);
  if (idx === -1) return res.status(404).json({ error: 'Пользователь не найден' });

  const [removed] = users.splice(idx, 1);
  res.json({ message: 'Удалено', item: removed });
});

module.exports = router;