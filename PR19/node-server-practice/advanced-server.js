const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

let users = [
  { id: 1, name: 'Иван Иванов', email: 'ivan@example.com' },
  { id: 2, name: 'Петр Петров', email: 'petr@example.com' },
  { id: 3, name: 'Мария Сидорова', email: 'maria@example.com' }
];

const PORT = process.env.PORT || 3000;

// ---- middleware ----

function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} — IP ${req.socket.remoteAddress}`);
  next();
}

function parseJsonBody(req, res, next) {
  if (req.method !== 'POST' && req.method !== 'PUT') return next();

  let raw = '';
  req.on('data', chunk => { raw += chunk; });
  req.on('end', () => {
    if (!raw) return next();
    try {
      req.body = JSON.parse(raw);
      next();
    } catch {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Неверный формат JSON' }));
    }
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

function staticFiles(req, res, next) {
  const { pathname } = url.parse(req.url, true);
  if (pathname.startsWith('/api/')) return next();

  const rel = pathname === '/' ? '/client.html' : pathname;
  const filePath = path.join(__dirname, rel);

  fs.readFile(filePath, (err, data) => {
    if (err) return next();

    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
}

// ---- цепочка middleware ----

function applyMiddleware(req, res, stack, i = 0) {
  if (i >= stack.length) return;
  stack[i](req, res, () => applyMiddleware(req, res, stack, i + 1));
}

// ---- хелперы и обработчики API ----

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function getId(pathname) {
  return Number(pathname.split('/')[3]);
}

function handleRoutes(req, res) {
  const { pathname } = url.parse(req.url, true);
  const method = req.method;

  if (pathname === '/api/users' && method === 'GET') {
    return sendJson(res, 200, users);
  }

  if (pathname === '/api/users' && method === 'POST') {
    if (!req.body?.name || !req.body?.email) {
      return sendJson(res, 400, { error: 'Имя и email обязательны' });
    }
    const user = {
      id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
      name: req.body.name,
      email: req.body.email
    };
    users.push(user);
    return sendJson(res, 201, user);
  }

  if (pathname === '/api/status' && method === 'GET') {
    return sendJson(res, 200, {
      status: 'running',
      timestamp: new Date().toISOString(),
      usersCount: users.length,
      memoryUsage: process.memoryUsage()
    });
  }

  if (pathname.startsWith('/api/users/')) {
    const id = getId(pathname);
    const idx = users.findIndex(u => u.id === id);

    if (method === 'GET') {
      if (idx === -1) return sendJson(res, 404, { error: 'Пользователь не найден' });
      return sendJson(res, 200, users[idx]);
    }

    if (method === 'PUT') {
      if (idx === -1) return sendJson(res, 404, { error: 'Пользователь не найден' });
      users[idx] = { ...users[idx], ...req.body, id };
      return sendJson(res, 200, users[idx]);
    }

    if (method === 'DELETE') {
      if (idx === -1) return sendJson(res, 404, { error: 'Пользователь не найден' });
      const [removed] = users.splice(idx, 1);
      return sendJson(res, 200, { message: 'Пользователь удалён', user: removed });
    }
  }

  sendJson(res, 404, { error: 'Маршрут не найден' });
}

// ---- сервер ----

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  applyMiddleware(req, res, [logger, parseJsonBody, staticFiles, handleRoutes]);
});

server.listen(PORT, () => {
  console.log(`Продвинутый сервер запущен: http://localhost:${PORT}`);
  console.log(`Тестовая страница: http://localhost:${PORT}/client.html`);
});