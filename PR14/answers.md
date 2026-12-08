# Ответы на вопросы

**1. Что такое Fetch API и чем он отличается от XMLHttpRequest (XHR)?**
Fetch API — современный встроенный интерфейс для HTTP-запросов. Возвращает промисы, поддерживает `async/await`, более простой и гибкий синтаксис. XHR — устаревший, работает на колбэках (`onload`, `onerror`), более громоздкий. Fetch поддерживает `Request`/`Response` объекты, `ReadableStream`, `AbortController`.

**2. Как выполнить GET-запрос с помощью fetch?**
Метод GET — по умолчанию. Нужно обязательно проверять `res.ok` и вызывать `res.json()` для получения данных.

    const res = await fetch('https://api.example.com/data');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

**3. Как выполнить POST-запрос и передать JSON-данные?**
Важно: указать заголовок `Content-Type: application/json` и сериализовать объект через `JSON.stringify`.

    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: '...', body: '...' })
    });
    const data = await res.json();

**4. В чём разница между PUT и PATCH?**
- **PUT** — полное обновление ресурса (заменяет все поля).
- **PATCH** — частичное обновление (меняет только переданные поля).

**5. Как передать параметры в URL запроса?**
Использовать `URLSearchParams`:

    const params = new URLSearchParams({ userId: 1, _limit: 5 });
    const res = await fetch(`/posts?${params}`);

Или вручную: `?userId=1&_limit=5`.

**6. Как работать с заголовками запроса и ответа?**
**Запрос:** передать объект `headers` во втором аргументе `fetch` (например, `Authorization`, `Content-Type`).
**Ответ:** `res.headers.get('content-type')` или перебрать через `res.headers.forEach(...)`.

**7. В чём разница между сетевыми ошибками и HTTP-ошибками в fetch?**
- **Сетевые ошибки** (DNS, нет интернета, CORS) — `fetch` отклоняет промис (`TypeError`), ловится через `catch`.
- **HTTP-ошибки** (404, 500) — `fetch` **не** отклоняет промис, `res.ok === false`, нужно проверять вручную.

**8. Как отменить fetch-запрос?**
С помощью `AbortController`:

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(url, { signal: controller.signal });

При отмене возникает ошибка с `err.name === 'AbortError'`.

**9. Что такое `Promise.all`, `Promise.race`, `Promise.allSettled` в контексте fetch?**
- `Promise.all` — ждёт все запросы, падает при первой ошибке.
- `Promise.race` — возвращает результат первого завершившегося запроса.
- `Promise.allSettled` — ждёт все, возвращает статусы (fulfilled/rejected), не падает при ошибках.

**10. Какие меры безопасности нужно соблюдать при работе с Fetch API?**
Проверять `res.ok` (не полагаться на `fetch`, что он упадёт при 404/500). Использовать HTTPS, ограничивать время запроса через `AbortController`, валидировать данные с сервера, не вставлять ответ через `innerHTML` (XSS), хранить токены безопасно.

