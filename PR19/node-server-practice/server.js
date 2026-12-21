const http = require('http');
const url = require('url');

// Хранилище пользователей в памяти
let users = [
  { id: 1, name: 'Иван Иванов', email: 'ivan@example.com' },
  { id: 2, name: 'Петр Петров', email: 'petr@example.com' },
  { id: 3, name: 'Мария Сидорова', email: 'maria@example.com' }
];

const PORT = process.env.PORT || 3000;

// ---- вспомогательные функции ----

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); }
      catch (e) { reject(new Error('bad_json')); }
    });
    req.on('error', reject);
  });
}

function nextId() {
  return users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
}

function findUserId(pathname) {
  return Number(pathname.split('/')[3]);
}

// ---- обработчики ----

function home(req, res) {
  sendJson(res, 200, {
    service: 'user-api',
    version: '1.0',
    routes: {
      'GET /api/users': 'список пользователей',
      'POST /api/users': 'создать пользователя',
      'GET /api/users/:id': 'один пользователь',
      'PUT /api/users/:id': 'обновить пользователя',
      'DELETE /api/users/:id': 'удалить пользователя',
      'GET /api/status': 'состояние сервера'
    }
  });
}

function listUsers(req, res) {
  sendJson(res, 200, users);
}

function getUser(req, res, pathname) {
  const id = findUserId(pathname);
  const user = users.find(u => u.id === id);
  if (!user) return sendJson(res, 404, { error: 'Пользователь не найден' });
  sendJson(res, 200, user);
}

async function createUser(req, res) {
  let data;
  try { data = await readJsonBody(req); }
  catch { return sendJson(res, 400, { error: 'Неверный формат JSON' }); }

  if (!data.name || !data.email) {
    return sendJson(res, 400, { error: 'Поля name и email обязательны' });
  }

  const user = { id: nextId(), name: data.name, email: data.email };
  users.push(user);
  sendJson(res, 201, user);
}

async function updateUser(req, res, pathname) {
  const id = findUserId(pathname);
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return sendJson(res, 404, { error: 'Пользователь не найден' });

  let data;
  try { data = await readJsonBody(req); }
  catch { return sendJson(res, 400, { error: 'Неверный формат JSON' }); }

  users[idx] = { ...users[idx], ...data, id };
  sendJson(res, 200, users[idx]);
}

function deleteUser(req, res, pathname) {
  const id = findUserId(pathname);
  const idx = users.findIndex(u => u.id === id);
  if (idx === -1) return sendJson(res, 404, { error: 'Пользователь не найден' });

  const [removed] = users.splice(idx, 1);
  sendJson(res, 200, { message: 'Пользователь удалён', user: removed });
}

function status(req, res) {
  sendJson(res, 200, {
    status: 'ok',
    time: new Date().toISOString(),
    usersCount: users.length,
    memory: process.memoryUsage()
  });
}

// ---- сам сервер ----

const server = http.createServer((req, res) => {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const { pathname } = url.parse(req.url, true);
  const method = req.method;

  console.log(`[${new Date().toISOString()}] ${method} ${pathname}`);

  if (pathname === '/' && method === 'GET') return home(req, res);
  if (pathname === '/api/users' && method === 'GET') return listUsers(req, res);
  if (pathname === '/api/users' && method === 'POST') return createUser(req, res);
  if (pathname === '/api/status' && method === 'GET') return status(req, res);

  if (pathname.startsWith('/api/users/')) {
    if (method === 'GET') return getUser(req, res, pathname);
    if (method === 'PUT') return updateUser(req, res, pathname);
    if (method === 'DELETE') return deleteUser(req, res, pathname);
  }

  sendJson(res, 404, { error: 'Маршрут не найден' });
});

server.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
  console.log(`Тестовые адреса:`);
  console.log(`  GET  http://localhost:${PORT}/`);
  console.log(`  GET  http://localhost:${PORT}/api/users`);
  console.log(`  POST http://localhost:${PORT}/api/users`);
  console.log(`  GET  http://localhost:${PORT}/api/users/1`);
  console.log(`  PUT  http://localhost:${PORT}/api/users/1`);
  console.log(`  DEL  http://localhost:${PORT}/api/users/1`);
  console.log(`  GET  http://localhost:${PORT}/api/status`);
});