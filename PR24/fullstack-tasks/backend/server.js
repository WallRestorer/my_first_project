const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Простая имитация задержки сети — чтобы на фронте было видно loading
app.use((req, res, next) => {
  setTimeout(next, 200);
});

let tasks = [
  {
    id: 1,
    title: 'Изучить React',
    description: 'Хуки, роутинг, состояние',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Написать API',
    description: 'Express + CORS',
    completed: true,
    createdAt: new Date().toISOString()
  }
];

const nextId = () => (tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1);

function cleanTitle(v) {
  return typeof v === 'string' ? v.trim() : '';
}

// GET /api/tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// GET /api/tasks/:id
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Задача не найдена' });
  res.json(task);
});

// POST /api/tasks
app.post('/api/tasks', (req, res) => {
  const title = cleanTitle(req.body?.title);
  if (!title) {
    return res.status(400).json({ error: 'Поле title обязательно' });
  }

  const task = {
    id: nextId(),
    title,
    description: typeof req.body.description === 'string' ? req.body.description.trim() : '',
    completed: Boolean(req.body.completed),
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  res.status(201).json(task);
});

// PUT /api/tasks/:id
app.put('/api/tasks/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Задача не найдена' });

  const title = cleanTitle(req.body?.title);
  if (!title) {
    return res.status(400).json({ error: 'Поле title обязательно' });
  }

  tasks[idx] = {
    ...tasks[idx],
    title,
    description: typeof req.body.description === 'string' ? req.body.description.trim() : tasks[idx].description,
    completed: req.body.completed !== undefined ? Boolean(req.body.completed) : tasks[idx].completed
  };

  res.json(tasks[idx]);
});

// PATCH /api/tasks/:id (частичное обновление)
app.patch('/api/tasks/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Задача не найдена' });

  const patch = {};
  if (req.body?.title !== undefined) patch.title = cleanTitle(req.body.title);
  if (req.body?.description !== undefined) patch.description = String(req.body.description).trim();
  if (req.body?.completed !== undefined) patch.completed = Boolean(req.body.completed);

  if (patch.title !== undefined && !patch.title) {
    return res.status(400).json({ error: 'title не может быть пустым' });
  }

  tasks[idx] = { ...tasks[idx], ...patch };
  res.json(tasks[idx]);
});

// DELETE /api/tasks/:id
app.delete('/api/tasks/:id', (req, res) => {
  const idx = tasks.findIndex(t => t.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Задача не найдена' });

  const [removed] = tasks.splice(idx, 1);
  res.json({ message: 'Удалено', task: removed });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден', path: req.originalUrl });
});

// Ошибки
app.use((err, req, res, next) => {
  console.error('Ошибка:', err.message);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON' });
  }
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
  console.log(`Backend запущен: http://localhost:${PORT}`);
});