const express = require('express');
const BookRepository = require('./repositories/bookRepository');
const AuthorRepository = require('./repositories/authorRepository');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Логирование
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// ВАЛИДАЦИЯ
function validateBook(data, { partial = false } = {}) {
  const errors = [];
  if (!partial || data.title !== undefined) {
    if (!data.title || typeof data.title !== 'string') errors.push('title обязателен');
  }
  if (data.year !== undefined) {
    const y = Number(data.year);
    if (!Number.isInteger(y) || y < 0) errors.push('year должен быть числом ≥ 0');
  }
  return errors;
}

// КНИГИ

// GET /api/books
app.get('/api/books', async (req, res, next) => {
  try {
    const { author_id, category_id, year, page, limit } = req.query;
    const result = await BookRepository.list({ authorId: author_id, categoryId: category_id, year, page, limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// GET /api/books/:id
app.get('/api/books/:id', async (req, res, next) => {
  try {
    const book = await BookRepository.findById(Number(req.params.id));
    if (!book) return res.status(404).json({ error: 'Книга не найдена' });
    res.json(book);
  } catch (err) {
    next(err);
  }
});

// POST /api/books
app.post('/api/books', async (req, res, next) => {
  try {
    const errors = validateBook(req.body || {});
    if (errors.length) return res.status(400).json({ error: 'Ошибка валидации', details: errors });

    const book = await BookRepository.create({
      title: req.body.title,
      author_id: req.body.author_id ?? null,
      category_id: req.body.category_id ?? null,
      isbn: req.body.isbn ?? null,
      year: req.body.year ?? null
    });

    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
});

// PUT /api/books/:id
app.put('/api/books/:id', async (req, res, next) => {
  try {
    const existing = await BookRepository.findById(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Книга не найдена' });

    const errors = validateBook(req.body || {});
    if (errors.length) return res.status(400).json({ error: 'Ошибка валидации', details: errors });

    const updated = await BookRepository.update(existing.id, {
      title: req.body.title,
      author_id: req.body.author_id ?? existing.author_id,
      category_id: req.body.category_id ?? existing.category_id,
      isbn: req.body.isbn ?? existing.isbn,
      year: req.body.year ?? existing.year
    });

    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/books/:id
app.delete('/api/books/:id', async (req, res, next) => {
  try {
    const removed = await BookRepository.remove(Number(req.params.id));
    if (!removed) return res.status(404).json({ error: 'Книга не найдена' });
    res.json({ message: 'Книга удалена', data: removed });
  } catch (err) {
    next(err);
  }
});

// АВТОРЫ

// GET /api/authors
app.get('/api/authors', async (req, res, next) => {
  try {
    const result = await AuthorRepository.list(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// GET /api/authors/:id/books
app.get('/api/authors/:id/books', async (req, res, next) => {
  try {
    const author = await AuthorRepository.findWithBooks(Number(req.params.id));
    if (!author) return res.status(404).json({ error: 'Автор не найден' });
    res.json(author);
  } catch (err) {
    next(err);
  }
});

// POST /api/authors
app.post('/api/authors', async (req, res, next) => {
  try {
    const { name, bio } = req.body || {};
    if (!name) return res.status(400).json({ error: 'Поле name обязательно' });

    const author = await AuthorRepository.create({ name, bio: bio ?? null });
    res.status(201).json(author);
  } catch (err) {
    next(err);
  }
});

// 404 
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден', path: req.originalUrl });
});

// ОБРАБОТКА ОШИБОК БД
app.use((err, req, res, next) => {
  console.error('Ошибка:', err.message);

  // Нарушение уникальности (SQLite)
  if (err.code === 'SQLITE_CONSTRAINT') {
    return res.status(409).json({ error: 'Нарушение уникальности данных', message: err.message });
  }

  // Ошибка внешнего ключа
  if (err.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
    return res.status(400).json({ error: 'Связанная запись не существует' });
  }

  // Битый JSON
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON' });
  }

  res.status(500).json({
    error: 'Внутренняя ошибка сервера',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});