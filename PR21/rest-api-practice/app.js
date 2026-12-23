const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// ---------- ХРАНИЛИЩЕ ----------
let catalog = [
  {
    id: 1,
    title: 'JavaScript для начинающих',
    author: 'Иван Иванов',
    year: 2023,
    isbn: '123-456-789',
    genre: 'Программирование',
    available: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  },
  {
    id: 2,
    title: 'Мастер и Маргарита',
    author: 'Михаил Булгаков',
    year: 1967,
    isbn: '978-5-04-116656-0',
    genre: 'Роман',
    available: true,
    createdAt: '2024-01-02T00:00:00.000Z',
    updatedAt: '2024-01-02T00:00:00.000Z'
  },
  {
    id: 3,
    title: 'Гарри Поттер и философский камень',
    author: 'Джоан Роулинг',
    year: 1997,
    isbn: '978-5-389-07435-4',
    genre: 'Фэнтези',
    available: false,
    createdAt: '2024-01-03T00:00:00.000Z',
    updatedAt: '2024-01-03T00:00:00.000Z'
  }
];

// ---------- ЛОГИРОВАНИЕ ----------
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// ---------- ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ----------
function generateId() {
  return catalog.length ? Math.max(...catalog.map(b => b.id)) + 1 : 1;
}

function getBookById(rawId) {
  const id = Number(rawId);
  return catalog.find(b => b.id === id);
}

function checkFields(payload, mode) {
  const errors = [];
  const { title, author, year, isbn } = payload;

  if (mode === 'create') {
    if (!title) errors.push('title — обязательное поле');
    if (!author) errors.push('author — обязательное поле');
  }

  if (mode === 'patch') {
    if (title !== undefined && !title) errors.push('title не может быть пустым');
    if (author !== undefined && !author) errors.push('author не может быть пустым');
  }

  if (year !== undefined) {
    const n = Number(year);
    if (!Number.isInteger(n) || n < 0) errors.push('year должен быть числом ≥ 0');
  }

  if (isbn !== undefined && typeof isbn !== 'string') {
    errors.push('isbn должен быть строкой');
  }

  return errors;
}

function isbnTaken(isbn, exceptId = null) {
  if (!isbn) return false;
  return catalog.some(b => b.isbn === isbn && b.id !== exceptId);
}

// ---------- GET /api/books ----------
app.get('/api/books', (req, res) => {
  const { author, genre, year, page = 1, limit = 10 } = req.query;

  let list = catalog;

  if (author) {
    list = list.filter(b =>
      b.author.toLowerCase().includes(String(author).toLowerCase())
    );
  }
  if (genre) {
    list = list.filter(b =>
      b.genre.toLowerCase() === String(genre).toLowerCase()
    );
  }
  if (year) {
    list = list.filter(b => b.year === Number(year));
  }

  const currentPage = Math.max(1, Number(page) || 1);
  const perPage = Math.min(100, Math.max(1, Number(limit) || 10));
  const offset = (currentPage - 1) * perPage;

  const slice = list.slice(offset, offset + perPage);

  res.status(200).json({
    meta: {
      total: list.length,
      page: currentPage,
      perPage,
      pages: Math.ceil(list.length / perPage)
    },
    data: slice
  });
});

// ---------- GET /api/books/:id ----------
app.get('/api/books/:id', (req, res) => {
  const book = getBookById(req.params.id);
  if (!book) {
    return res.status(404).json({ error: 'Книга не найдена' });
  }
  res.status(200).json({ data: book });
});

// ---------- POST /api/books ----------
app.post('/api/books', (req, res) => {
  const errors = checkFields(req.body || {}, 'create');
  if (errors.length) {
    return res.status(400).json({ error: 'Некорректные данные', details: errors });
  }

  if (isbnTaken(req.body.isbn)) {
    return res.status(409).json({ error: 'ISBN уже используется' });
  }

  const stamp = new Date().toISOString();
  const book = {
    id: generateId(),
    title: req.body.title,
    author: req.body.author,
    year: req.body.year ?? null,
    isbn: req.body.isbn ?? null,
    genre: req.body.genre ?? null,
    available: req.body.available ?? true,
    createdAt: stamp,
    updatedAt: stamp
  };

  catalog.push(book);
  res.status(201).json({ message: 'Книга добавлена', data: book });
});

// ---------- PUT /api/books/:id ----------
app.put('/api/books/:id', (req, res) => {
  const index = catalog.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Книга не найдена' });
  }

  const errors = checkFields(req.body || {}, 'create');
  if (errors.length) {
    return res.status(400).json({ error: 'Некорректные данные', details: errors });
  }

  if (isbnTaken(req.body.isbn, catalog[index].id)) {
    return res.status(409).json({ error: 'ISBN уже используется' });
  }

  catalog[index] = {
    ...catalog[index],
    title: req.body.title,
    author: req.body.author,
    year: req.body.year ?? null,
    isbn: req.body.isbn ?? null,
    genre: req.body.genre ?? null,
    available: req.body.available ?? catalog[index].available,
    updatedAt: new Date().toISOString()
  };

  res.status(200).json({ message: 'Книга обновлена полностью', data: catalog[index] });
});

// ---------- PATCH /api/books/:id ----------
app.patch('/api/books/:id', (req, res) => {
  const index = catalog.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Книга не найдена' });
  }

  const errors = checkFields(req.body || {}, 'patch');
  if (errors.length) {
    return res.status(400).json({ error: 'Некорректные данные', details: errors });
  }

  if (isbnTaken(req.body.isbn, catalog[index].id)) {
    return res.status(409).json({ error: 'ISBN уже используется' });
  }

  const allowed = ['title', 'author', 'year', 'isbn', 'genre', 'available'];
  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      catalog[index][key] = req.body[key];
    }
  }
  catalog[index].updatedAt = new Date().toISOString();

  res.status(200).json({ message: 'Книга обновлена частично', data: catalog[index] });
});

// ---------- DELETE /api/books/:id ----------
app.delete('/api/books/:id', (req, res) => {
  const index = catalog.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Книга не найдена' });
  }

  const [removed] = catalog.splice(index, 1);
  res.status(200).json({ message: 'Книга удалена', data: removed });
});

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден', path: req.originalUrl });
});

// ---------- ОБРАБОТКА ОШИБОК ----------
app.use((err, req, res, next) => {
  console.error('Ошибка:', err.message);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON' });
  }

  res.status(500).json({
    error: 'Внутренняя ошибка сервера',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`API запущен: http://localhost:${PORT}`);
});