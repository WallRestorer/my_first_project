const express = require('express');
const authRoutes = require('./routes/auth');
const { authenticate } = require('./middleware/auth');
const { allow } = require('./middleware/roles');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Публичные маршруты
app.use('/api/auth', authRoutes);

// Защищённые (любой авторизованный)
app.get('/api/protected', authenticate, (req, res) => {
  res.json({
    message: 'Доступ разрешён',
    user: req.user
  });
});

app.get('/api/me', authenticate, (req, res) => {
  res.json(req.user);
});

// Только admin
app.get('/api/admin', authenticate, allow('admin'), (req, res) => {
  res.json({
    message: 'Это админский раздел',
    user: req.user
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден', path: req.originalUrl });
});

// Обработка ошибок
app.use((err, req, res, next) => {
  console.error('Ошибка:', err.message);

  if (err.code === 'SQLITE_CONSTRAINT') {
    return res.status(409).json({ error: 'Нарушение уникальности' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON' });
  }

  res.status(500).json({
    error: 'Внутренняя ошибка сервера',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`Auth API запущен: http://localhost:${PORT}`);
});