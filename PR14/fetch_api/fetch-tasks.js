const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

// ЗАДАНИЕ 1: БАЗОВЫЕ GET ЗАПРОСЫ

async function fetchGetRequest() {
    const output = document.getElementById('get-output');
    output.textContent = 'Загрузка...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        output.textContent = `Заголовок: ${data.title}\nТело: ${data.body}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchJsonData() {
    const output = document.getElementById('get-output');
    const container = document.getElementById('get-data');
    output.textContent = 'Загрузка пользователей...';
    output.className = 'output';
    container.innerHTML = '';

    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const users = await response.json();

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'user-card';
            card.innerHTML = `
                <h4>${user.name}</h4>
                <p>Email: ${user.email}</p>
                <p>Телефон: ${user.phone}</p>
            `;
            container.appendChild(card);
        });

        output.textContent = `Загружено пользователей: ${users.length}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchWithError() {
    const output = document.getElementById('get-output');
    output.textContent = 'Тест ошибки...';
    output.className = 'output';

    try {
        // Несуществующий домен = сетевая ошибка
        await fetch('https://this-domain-does-not-exist-12345.com/data');
        output.textContent = 'Неожиданно: запрос прошёл';
    } catch (err) {
        output.textContent = `Сетевая ошибка (TypeError): ${err.message}\n\n` +
            `Отличие: HTTP-ошибки (404, 500) не бросают исключение — нужно проверять response.ok. ` +
            `Сетевые ошибки (DNS, отключение) бросают TypeError.`;
        output.className = 'output error';
    }
}

function setupGetRequests() {
    document.getElementById('fetch-get').addEventListener('click', fetchGetRequest);
    document.getElementById('fetch-json').addEventListener('click', fetchJsonData);
    document.getElementById('fetch-error').addEventListener('click', fetchWithError);
}

// ЗАДАНИЕ 2: CRUD

async function fetchPostRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'POST: отправка...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: 'Новый пост',
                body: 'Текст поста из ПР №14',
                userId: 1
            })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        output.textContent = `POST успешно (ID: ${data.id})\n${JSON.stringify(data, null, 2)}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка POST: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchPutRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'PUT: обновление...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: 1,
                title: 'Полностью обновлённый пост',
                body: 'Новое содержимое',
                userId: 1
            })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        output.textContent = `PUT успешно (все поля обновлены)\n${JSON.stringify(data, null, 2)}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка PUT: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchPatchRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'PATCH: частичное обновление...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Только заголовок обновлён' })
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        output.textContent = `PATCH успешно (только title)\n` +
            `Отличие от PUT: PUT заменяет все поля, PATCH — только указанные.\n` +
            JSON.stringify(data, null, 2);
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка PATCH: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchDeleteRequest() {
    const output = document.getElementById('crud-output');
    output.textContent = 'DELETE: удаление...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, { method: 'DELETE' });
        output.textContent = `DELETE выполнен. Статус: ${response.status} ${response.statusText}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка DELETE: ${err.message}`;
        output.className = 'output error';
    }
}

function setupCrudRequests() {
    document.getElementById('fetch-post').addEventListener('click', fetchPostRequest);
    document.getElementById('fetch-put').addEventListener('click', fetchPutRequest);
    document.getElementById('fetch-patch').addEventListener('click', fetchPatchRequest);
    document.getElementById('fetch-delete').addEventListener('click', fetchDeleteRequest);
}

// ЗАДАНИЕ 3: ЗАГОЛОВКИ И ПАРАМЕТРЫ

async function fetchWithHeaders() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Отправка с кастомными заголовками...';
    output.className = 'output';

    const headers = {
        'Content-Type': 'application/json',
        'X-Custom-Header': 'MyValue123',
        'Authorization': 'Bearer test-token-abc'
    };

    try {
        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: 'POST',
            headers,
            body: JSON.stringify({ title: 'С заголовками', body: 'x', userId: 1 })
        });
        const data = await response.json();
        output.textContent = `Отправленные заголовки:\n${JSON.stringify(headers, null, 2)}\n\nОтвет: ID ${data.id}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchWithAuth() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Имитация авторизации...';
    output.className = 'output';

    // Basic Auth: base64 от "user:pass"
    const basicToken = btoa('user:password');
    const headers = {
        'Authorization': `Basic ${basicToken}`,
        'X-Auth-Type': 'Basic'
    };

    output.textContent = `Basic Auth заголовок: Authorization: Basic ${basicToken}\n` +
        `Bearer Auth: Authorization: Bearer <token>\n\n` +
        `При неверных данных сервер вернёт 401 Unauthorized.`;
    output.className = 'output warning';
}

async function fetchWithParams() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Запрос с параметрами...';
    output.className = 'output';

    try {
        const params = new URLSearchParams({ userId: 1, _limit: 3 });
        const response = await fetch(`${API_BASE_URL}/posts?${params}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        output.textContent = `URL: ${API_BASE_URL}/posts?${params}\nПолучено постов: ${data.length}\n` +
            data.map(p => `- ${p.title}`).join('\n');
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchWithTimeout() {
    const output = document.getElementById('headers-output');
    output.textContent = 'Запрос с таймаутом (2 сек)...';
    output.className = 'output';

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`, { signal: controller.signal });
        clearTimeout(timeoutId);
        const data = await response.json();
        output.textContent = `Успешно за 2 сек: ${data.title}`;
        output.className = 'output success';
    } catch (err) {
        clearTimeout(timeoutId);
        if (err.name === 'AbortError') {
            output.textContent = 'Запрос отменён по таймауту (AbortError)';
            output.className = 'output error';
        } else {
            output.textContent = `Ошибка: ${err.message}`;
            output.className = 'output error';
        }
    }
}

function setupHeaderRequests() {
    document.getElementById('fetch-headers').addEventListener('click', fetchWithHeaders);
    document.getElementById('fetch-auth').addEventListener('click', fetchWithAuth);
    document.getElementById('fetch-params').addEventListener('click', fetchWithParams);
    document.getElementById('fetch-timeout').addEventListener('click', fetchWithTimeout);
}

// ЗАДАНИЕ 4: ОБРАБОТКА ОТВЕТОВ

async function fetchStatusCheck() {
    const output = document.getElementById('response-output');
    output.textContent = 'Проверка статусов...';
    output.className = 'output';

    try {
        const okRes = await fetch(`${API_BASE_URL}/posts/1`);
        const notFoundRes = await fetch(`${API_BASE_URL}/posts/99999`);

        output.textContent =
            `GET /posts/1 -> ${okRes.status} ${okRes.statusText} (ok: ${okRes.ok})\n` +
            `GET /posts/99999 -> ${notFoundRes.status} ${notFoundRes.statusText} (ok: ${notFoundRes.ok})\n\n` +
            `Важно: fetch не бросает исключение при 404 — нужно проверять response.ok.`;
        output.className = 'output warning';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchReadHeaders() {
    const output = document.getElementById('response-output');
    output.textContent = 'Чтение заголовков ответа...';
    output.className = 'output';

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);
        const headersObj = {};
        response.headers.forEach((value, key) => { headersObj[key] = value; });
        output.textContent = 'Заголовки ответа:\n' + JSON.stringify(headersObj, null, 2);
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchBlobExample() {
    const output = document.getElementById('response-output');
    const container = document.getElementById('response-data');
    output.textContent = 'Загрузка Blob...';
    output.className = 'output';
    container.innerHTML = '';

    try {
        // Грузим SVG-картинку через data URI и превращаем в Blob
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><circle cx="50" cy="50" r="40" fill="#4a6cf7"/></svg>';
        const response = await fetch('data:image/svg+xml;base64,' + btoa(svg));
        const blob = await response.blob();

        const img = document.createElement('img');
        img.src = URL.createObjectURL(blob);
        img.style.maxWidth = '100px';
        container.appendChild(img);

        output.textContent = `Blob получен: type=${blob.type}, size=${blob.size} байт`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function fetchFormDataExample() {
    const output = document.getElementById('response-output');
    output.textContent = 'Отправка FormData...';
    output.className = 'output';

    try {
        const formData = new FormData();
        formData.append('title', 'Пост через FormData');
        formData.append('body', 'Текст из FormData');
        formData.append('userId', '1');

        const response = await fetch(`${API_BASE_URL}/posts`, {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        output.textContent = `FormData отправлена (без Content-Type — браузер сам ставит boundary)\n` +
            `Ответ: ID ${data.id}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

function setupResponseRequests() {
    document.getElementById('fetch-status').addEventListener('click', fetchStatusCheck);
    document.getElementById('fetch-headers-response').addEventListener('click', fetchReadHeaders);
    document.getElementById('fetch-blob').addEventListener('click', fetchBlobExample);
    document.getElementById('fetch-formdata').addEventListener('click', fetchFormDataExample);
}

// ЗАДАНИЕ 5: ОБРАБОТКА ОШИБОК

function setupErrorRequests() {
    const output = document.getElementById('error-output');

    document.getElementById('fetch-network-error').addEventListener('click', async () => {
        output.textContent = 'Сетевая ошибка...';
        output.className = 'output';
        try {
            await fetch('https://nonexistent-domain-12345.com/api');
        } catch (err) {
            output.textContent = `Сетевая ошибка: ${err.name}: ${err.message}`;
            output.className = 'output error';
        }
    });

    document.getElementById('fetch-http-error').addEventListener('click', async () => {
        output.textContent = 'HTTP-ошибка...';
        output.className = 'output';
        const res = await fetch(`${API_BASE_URL}/posts/99999`);
        if (!res.ok) {
            output.textContent = `HTTP ${res.status}: ${res.statusText}\n` +
                `fetch НЕ бросил исключение — обработали вручную через response.ok.`;
            output.className = 'output error';
        }
    });

    document.getElementById('fetch-abort').addEventListener('click', async () => {
        output.textContent = 'Отмена через AbortController...';
        output.className = 'output';
        const controller = new AbortController();
        setTimeout(() => controller.abort(), 100);
        try {
            await fetch(`${API_BASE_URL}/posts`, { signal: controller.signal });
        } catch (err) {
            output.textContent = `Отменено: ${err.name} — ${err.message}`;
            output.className = 'output error';
        }
    });

    document.getElementById('fetch-retry').addEventListener('click', async () => {
        output.textContent = 'Повторные попытки...';
        output.className = 'output';
        let attempt = 0;
        const maxAttempts = 3;

        async function tryFetch() {
            attempt++;
            if (attempt < 3) throw new Error(`Попытка ${attempt}: сервер недоступен`);
            const res = await fetch(`${API_BASE_URL}/posts/1`);
            return await res.json();
        }

        for (let i = 1; i <= maxAttempts; i++) {
            try {
                const data = await tryFetch();
                output.textContent = `Успех с ${attempt}-й попытки: ${data.title}`;
                output.className = 'output success';
                return;
            } catch (err) {
                output.textContent = err.message;
            }
        }
        output.textContent = 'Все попытки исчерпаны';
        output.className = 'output error';
    });
}

// ЗАДАНИЕ 6: ПАРАЛЛЕЛЬНЫЕ ЗАПРОСЫ

function setupParallelRequests() {
    const output = document.getElementById('parallel-output');

    document.getElementById('fetch-all').addEventListener('click', async () => {
        output.textContent = 'Promise.all: 3 запроса параллельно...';
        output.className = 'output';
        const start = Date.now();
        const [users, posts, comments] = await Promise.all([
            fetch(`${API_BASE_URL}/users`).then(r => r.json()),
            fetch(`${API_BASE_URL}/posts`).then(r => r.json()),
            fetch(`${API_BASE_URL}/comments`).then(r => r.json())
        ]);
        output.textContent = `Promise.all: users=${users.length}, posts=${posts.length}, comments=${comments.length}, время=${Date.now() - start} мс`;
        output.className = 'output success';
    });

    document.getElementById('fetch-race').addEventListener('click', async () => {
        output.textContent = 'Promise.race: кто быстрее?';
        output.className = 'output';
        const winner = await Promise.race([
            fetch(`${API_BASE_URL}/posts/1`).then(() => 'posts/1'),
            fetch(`${API_BASE_URL}/users/1`).then(() => 'users/1'),
            fetch(`${API_BASE_URL}/comments/1`).then(() => 'comments/1')
        ]);
        output.textContent = `Promise.race: победил ${winner}`;
        output.className = 'output success';
    });

    document.getElementById('fetch-sequential').addEventListener('click', async () => {
        output.textContent = 'Последовательные запросы...';
        output.className = 'output';
        const start = Date.now();
        await fetch(`${API_BASE_URL}/users/1`).then(r => r.json());
        output.textContent = 'Шаг 1/3: пользователь';
        await fetch(`${API_BASE_URL}/posts?userId=1`).then(r => r.json());
        output.textContent += '\nШаг 2/3: посты';
        await fetch(`${API_BASE_URL}/comments?postId=1`).then(r => r.json());
        output.textContent += `\nШаг 3/3: комментарии\nВремя: ${Date.now() - start} мс (медленнее, чем Promise.all)`;
        output.className = 'output success';
    });
}

// ЗАДАНИЕ 7: РЕАЛЬНЫЕ СЦЕНАРИИ

function setupRealScenarios() {
    const output = document.getElementById('scenario-output');
    const container = document.getElementById('scenario-data');

    document.getElementById('fetch-user-posts').addEventListener('click', async () => {
        output.textContent = 'Пользователь + его посты...';
        output.className = 'output';
        container.innerHTML = '';

        const user = await fetch(`${API_BASE_URL}/users/1`).then(r => r.json());
        const posts = await fetch(`${API_BASE_URL}/posts?userId=1`).then(r => r.json());

        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `<h4>${user.name}</h4><p>${user.email}</p>`;
        container.appendChild(userCard);

        posts.slice(0, 3).forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            postCard.innerHTML = `<h4>${post.title}</h4><p>${post.body.slice(0, 80)}...</p>`;
            container.appendChild(postCard);
        });

        output.textContent = `Пользователь ${user.name}, постов: ${posts.length}`;
        output.className = 'output success';
    });

    document.getElementById('fetch-search').addEventListener('click', async () => {
        output.textContent = 'Поиск постов...';
        output.className = 'output';
        container.innerHTML = '';

        const query = 'qui';
        const posts = await fetch(`${API_BASE_URL}/posts?q=${query}`).then(r => r.json());
        const found = posts.filter(p => p.title.includes(query) || p.body.includes(query));

        found.slice(0, 3).forEach(post => {
            const card = document.createElement('div');
            card.className = 'post-card';
            card.innerHTML = `<h4>${post.title}</h4><p>${post.body.slice(0, 80)}...</p>`;
            container.appendChild(card);
        });

        output.textContent = `Поиск "${query}": найдено ${found.length} (показаны 3)`;
        output.className = 'output success';
    });

    document.getElementById('fetch-upload').addEventListener('click', async () => {
        output.textContent = 'Симуляция загрузки...';
        output.className = 'output';
        for (let i = 1; i <= 3; i++) {
            await new Promise(r => setTimeout(r, 500));
            output.textContent = `Загрузка: ${i * 33}%`;
        }
        output.textContent = 'Загрузка завершена (симуляция)';
        output.className = 'output success';
    });

    document.getElementById('fetch-cache').addEventListener('click', async () => {
        output.textContent = 'Кэширование запросов...';
        output.className = 'output';

        const cache = {};

        async function cachedFetch(url) {
            if (cache[url]) {
                output.textContent += `\nКэш: ${url}`;
                return cache[url];
            }
            const start = Date.now();
            const data = await fetch(url).then(r => r.json());
            cache[url] = data;
            output.textContent += `\nЗагружено: ${url} (${Date.now() - start} мс)`;
            return data;
        }

        await cachedFetch(`${API_BASE_URL}/posts/1`);
        await cachedFetch(`${API_BASE_URL}/posts/1`); // из кэша
        await cachedFetch(`${API_BASE_URL}/posts/2`);

        output.textContent += '\nКэширование завершено';
        output.className = 'output success';
    });
}

// ИНИЦИАЛИЗАЦИЯ

function initializeApp() {
    setupGetRequests();
    setupCrudRequests();
    setupHeaderRequests();
    setupResponseRequests();
    setupErrorRequests();
    setupParallelRequests();
    setupRealScenarios();
    console.log('Приложение инициализировано!');
}

document.addEventListener('DOMContentLoaded', initializeApp);