const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const usersRouter = require('./routes/users');
const productsRouter = require('./routes/products');

app.use(express.json());

// Логирование
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} — ${req.method} ${req.originalUrl} — IP ${req.ip}`);
  next();
});

// Базовые заголовки безопасности
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});

// Простейший rate limiting по IP
const hits = new Map();
app.use((req, res, next) => {
  const key = req.ip;
  const now = Date.now();
  const WINDOW = 15 * 60 * 1000;
  const LIMIT = 100;

  const entry = hits.get(key);
  if (!entry || now - entry.since > WINDOW) {
    hits.set(key, { count: 1, since: now });
  } else {
    entry.count++;
    if (entry.count > LIMIT) {
      return res.status(429).json({ error: 'Слишком много запросов, попробуйте позже' });
    }
  }
  next();
});

// Корень
app.get('/', (req, res) => {
  res.json({
    message: 'Express API',
    endpoints: {
      users: '/api/users',
      products: '/api/products',
      health: '/health',
      status: '/api/status'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    time: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

app.get('/api/status', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString() });
});

// Роутеры
app.use('/api/users', usersRouter);
app.use('/api/products', productsRouter);

// 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Маршрут не найден',
    path: req.originalUrl,
    available: [
      'GET /', 'GET /health', 'GET /api/status',
      'GET /api/users', 'GET /api/users/:id', 'POST /api/users',
      'PUT /api/users/:id', 'DELETE /api/users/:id',
      'GET /api/products', 'GET /api/products/:id', 'POST /api/products'
    ]
  });
});

// Централизованная обработка ошибок
app.use((err, req, res, next) => {
  console.error('Ошибка:', err.stack);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON в теле запроса' });
  }

  res.status(500).json({
    error: 'Внутренняя ошибка сервера',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Что-то пошло не так'
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});