// ЗАДАНИЕ 1: ОСНОВЫ ПРОМИСОВ

function createBasicPromise(shouldResolve = true) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldResolve) resolve('Успех!');
            else reject(new Error('Ошибка!'));
        }, 1000);
    });
}

function handleBasicPromise() {
    const output = document.getElementById('promise-output');
    output.textContent = 'Загрузка...';
    output.className = 'output';

    createBasicPromise(true)
        .then(result => {
            output.textContent = `Результат: ${result}`;
            output.className = 'output success';
        })
        .catch(err => {
            output.textContent = `Ошибка: ${err.message}`;
            output.className = 'output error';
        });
}

function createPromiseChain() {
    const output = document.getElementById('promise-output');
    output.textContent = 'Цепочка запущена...';
    output.className = 'output';

    const step = (message, delay) =>
        new Promise(resolve => setTimeout(() => resolve(message), delay));

    step('Шаг 1', 500)
        .then(r1 => {
            output.textContent = r1;
            return step(`${r1} -> Шаг 2`, 500);
        })
        .then(r2 => {
            output.textContent = r2;
            return step(`${r2} -> Шаг 3`, 500);
        })
        .then(r3 => {
            output.textContent = `${r3} -> Готово!`;
            output.className = 'output success';
        });
}

function handlePromiseError() {
    const output = document.getElementById('promise-output');
    output.textContent = 'Загрузка...';
    output.className = 'output';

    createBasicPromise(false)
        .then(result => {
            output.textContent = `Неожиданный успех: ${result}`;
        })
        .catch(err => {
            output.textContent = `Перехвачена ошибка: ${err.message}`;
            output.className = 'output error';
        });
}

function setupPromiseEvents() {
    document.getElementById('basic-promise').addEventListener('click', handleBasicPromise);
    document.getElementById('promise-chain').addEventListener('click', createPromiseChain);
    document.getElementById('promise-error').addEventListener('click', handlePromiseError);
}

// ЗАДАНИЕ 2: ASYNC/AWAIT

async function basicAsyncAwait() {
    const output = document.getElementById('async-output');
    output.textContent = 'Ожидание...';
    output.className = 'output';

    const result = await createBasicPromise(true);
    output.textContent = `Результат async/await: ${result}`;
    output.className = 'output success';
}

async function handleAsyncError() {
    const output = document.getElementById('async-output');
    output.textContent = 'Ожидание...';
    output.className = 'output';

    try {
        await createBasicPromise(false);
        output.textContent = 'Ошибки не было';
    } catch (err) {
        output.textContent = `Поймана ошибка: ${err.message}`;
        output.className = 'output error';
    }
}

async function parallelAsyncExecution() {
    const output = document.getElementById('async-output');
    output.textContent = 'Параллельный запуск...';
    output.className = 'output';

    const start = Date.now();

    const delay = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));

    const results = await Promise.all([
        delay(1000, 'Задача A'),
        delay(1000, 'Задача B'),
        delay(1000, 'Задача C')
    ]);

    const elapsed = Date.now() - start;
    output.textContent = `Результаты: ${results.join(', ')}. Время: ${elapsed} мс`;
    output.className = 'output success';
}

function setupAsyncEvents() {
    document.getElementById('basic-async').addEventListener('click', basicAsyncAwait);
    document.getElementById('async-error').addEventListener('click', handleAsyncError);
    document.getElementById('async-parallel').addEventListener('click', parallelAsyncExecution);
}

// ЗАДАНИЕ 3: РАБОТА С API

async function fetchUsers() {
    const output = document.getElementById('api-output');
    const dataContainer = document.getElementById('api-data');
    output.textContent = 'Загрузка пользователей...';
    output.className = 'output';
    dataContainer.innerHTML = '';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const users = await response.json();

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'user-card';
            card.innerHTML = `
                <h4>${user.name}</h4>
                <p>Email: ${user.email}</p>
                <p>Город: ${user.address.city}</p>
            `;
            dataContainer.appendChild(card);
        });

        output.textContent = `Загружено пользователей: ${users.length}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка загрузки: ${err.message}`;
        output.className = 'output error';
    }
}

async function createPost() {
    const output = document.getElementById('api-output');
    output.textContent = 'Отправка поста...';
    output.className = 'output';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: 'Мой новый пост',
                body: 'Текст поста из практической работы',
                userId: 1
            })
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        output.textContent = `Пост создан с ID: ${data.id}\n${JSON.stringify(data, null, 2)}`;
        output.className = 'output success';
    } catch (err) {
        output.textContent = `Ошибка создания поста: ${err.message}`;
        output.className = 'output error';
    }
}

async function testApiError() {
    const output = document.getElementById('api-output');
    output.textContent = 'Проверка обработки ошибок...';
    output.className = 'output';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/nonexistent-url-12345');
        if (!response.ok) throw new Error(`HTTP ${response.status}: ресурс не найден`);
        const data = await response.json();
        output.textContent = `Неожиданно: ${JSON.stringify(data)}`;
    } catch (err) {
        output.textContent = `Поймана ошибка API: ${err.message}`;
        output.className = 'output error';
    }
}

function setupApiEvents() {
    document.getElementById('fetch-users').addEventListener('click', fetchUsers);
    document.getElementById('fetch-post').addEventListener('click', createPost);
    document.getElementById('fetch-error').addEventListener('click', testApiError);
}

// ЗАДАНИЕ 4: ТАЙМЕРЫ

let intervalId = null;
let intervalCount = 0;

async function startAsyncInterval() {
    const output = document.getElementById('interval-output');
    if (intervalId !== null) return;

    intervalCount = 0;
    intervalId = setInterval(async () => {
        intervalCount++;
        output.textContent = `Интервал: ${intervalCount}`;
    }, 1000);
}

function stopAsyncInterval() {
    if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
    }
    intervalCount = 0;
    document.getElementById('interval-output').textContent = 'Интервал: 0';
}

function delayWithPromise(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function testDelay() {
    const output = document.getElementById('timer-output');
    output.textContent = 'Таймер: старт';

    for (let i = 1; i <= 3; i++) {
        await delayWithPromise(1000);
        output.textContent = `Таймер: ${i} сек. прошло`;
    }

    output.textContent = 'Таймер: задержка 3 сек. завершена';
    output.className = 'output success';
}

function setupTimerEvents() {
    document.getElementById('start-interval').addEventListener('click', startAsyncInterval);
    document.getElementById('stop-interval').addEventListener('click', stopAsyncInterval);
    document.getElementById('delay-promise').addEventListener('click', testDelay);
}

// ЗАДАНИЕ 5: ОБРАБОТКА ОШИБОК

async function tryCatchExample() {
    const output = document.getElementById('error-output');
    output.textContent = 'Проверка try/catch...';
    output.className = 'output';

    try {
        await createBasicPromise(false);
    } catch (err) {
        output.textContent = `Try/catch перехватил: ${err.message}`;
        output.className = 'output error';
    }
}

async function multipleErrorsExample() {
    const output = document.getElementById('error-output');
    output.textContent = 'Несколько промисов...';
    output.className = 'output';

    const results = await Promise.allSettled([
        createBasicPromise(true),
        createBasicPromise(false),
        createBasicPromise(true)
    ]);

    const summary = results.map((r, i) => {
        return r.status === 'fulfilled'
            ? `Задача ${i + 1}: ${r.value}`
            : `Задача ${i + 1}: ${r.reason.message}`;
    });

    output.textContent = summary.join('\n');
    output.className = 'output warning';
}

async function retryPatternExample() {
    const output = document.getElementById('error-output');
    output.textContent = 'Повторные попытки...';
    output.className = 'output';

    let attempt = 0;
    const maxAttempts = 3;

    async function tryOnce() {
        attempt++;
        if (attempt < 3) {
            throw new Error(`Попытка ${attempt} неудачна`);
        }
        return `Успех с ${attempt}-й попытки`;
    }

    for (let i = 1; i <= maxAttempts; i++) {
        try {
            const result = await tryOnce();
            output.textContent = result;
            output.className = 'output success';
            return;
        } catch (err) {
            output.textContent = err.message;
        }
    }

    output.textContent = 'Все попытки исчерпаны';
    output.className = 'output error';
}

function setupErrorEvents() {
    document.getElementById('try-catch').addEventListener('click', tryCatchExample);
    document.getElementById('multiple-errors').addEventListener('click', multipleErrorsExample);
    document.getElementById('retry-pattern').addEventListener('click', retryPatternExample);
}

// ЗАДАНИЕ 6: ПАРАЛЛЕЛЬНЫЕ ОПЕРАЦИИ

function setupParallelEvents() {
    const output = document.getElementById('parallel-output');
    const delay = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));

    document.getElementById('promise-all').addEventListener('click', async () => {
        output.textContent = 'Promise.all: выполнение...';
        output.className = 'output';
        const start = Date.now();
        const results = await Promise.all([
            delay(1000, 'A'),
            delay(1000, 'B'),
            delay(1000, 'C')
        ]);
        output.textContent = `Promise.all: [${results.join(', ')}], время: ${Date.now() - start} мс`;
        output.className = 'output success';
    });

    document.getElementById('promise-race').addEventListener('click', async () => {
        output.textContent = 'Promise.race: выполнение...';
        output.className = 'output';
        const result = await Promise.race([
            delay(500, 'Быстрая задача'),
            delay(1500, 'Медленная задача')
        ]);
        output.textContent = `Promise.race: победила "${result}"`;
        output.className = 'output success';
    });

    document.getElementById('promise-allSettled').addEventListener('click', async () => {
        output.textContent = 'Promise.allSettled: выполнение...';
        output.className = 'output';
        const results = await Promise.allSettled([
            delay(500, 'OK 1'),
            Promise.reject(new Error('Ошибка 1')),
            delay(500, 'OK 2')
        ]);
        const summary = results.map((r, i) =>
            r.status === 'fulfilled'
                ? `Задача ${i + 1}: ${r.value}`
                : `Задача ${i + 1}: ${r.reason.message}`
        );
        output.textContent = summary.join('\n');
        output.className = 'output warning';
    });
}

// ЗАДАНИЕ 7: РЕАЛЬНЫЕ СЦЕНАРИИ

function setupRealScenarios() {
    const output = document.getElementById('scenario-output');
    const progressFill = document.getElementById('progress-fill');
    const delay = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));

    // Последовательные запросы
    document.getElementById('sequential-requests').addEventListener('click', async () => {
        output.textContent = 'Последовательные запросы: старт';
        output.className = 'output';
        progressFill.style.width = '0%';

        const steps = ['Пользователи', 'Посты', 'Комментарии'];
        for (let i = 0; i < steps.length; i++) {
            await delay(800, steps[i]);
            output.textContent = `Шаг ${i + 1}/3: ${steps[i]} загружено`;
            progressFill.style.width = `${((i + 1) / steps.length) * 100}%`;
        }

        output.textContent = 'Все последовательные запросы завершены';
        output.className = 'output success';
    });

    // Симуляция загрузки
    document.getElementById('upload-simulation').addEventListener('click', async () => {
        output.textContent = 'Загрузка: 0%';
        output.className = 'output';
        progressFill.style.width = '0%';

        for (let i = 10; i <= 100; i += 10) {
            await delay(200);
            progressFill.style.width = `${i}%`;
            output.textContent = `Загрузка: ${i}%`;
        }

        output.textContent = 'Загрузка завершена';
        output.className = 'output success';
    });

    // Кэширование
    document.getElementById('cache-requests').addEventListener('click', async () => {
        output.textContent = 'Кэширование: первый запрос...';
        output.className = 'output';

        const cache = {};
        const fetchWithCache = async (url) => {
            if (cache[url]) {
                output.textContent += '\nИз кэша: ' + url;
                return cache[url];
            }
            const data = await delay(500, `Данные с ${url}`);
            cache[url] = data;
            output.textContent += '\nЗагружено: ' + url;
            return data;
        };

        await fetchWithCache('/api/users');
        await fetchWithCache('/api/users'); // из кэша
        await fetchWithCache('/api/posts');

        output.textContent += '\nКэширование завершено';
        output.className = 'output success';
    });
}

// ИНИЦИАЛИЗАЦИЯ

function initializeApp() {
    setupPromiseEvents();
    setupAsyncEvents();
    setupApiEvents();
    setupTimerEvents();
    setupErrorEvents();
    setupParallelEvents();
    setupRealScenarios();
    console.log('Приложение инициализировано!');
}

document.addEventListener('DOMContentLoaded', initializeApp);