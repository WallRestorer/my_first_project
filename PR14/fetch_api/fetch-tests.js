let passed = 0;
let failed = 0;

function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    if (isEqual) passed++; else failed++;
    console.log(`${isEqual ? 'PASS' : 'FAIL'}: ${testName}`, { expected, actual });
}

async function runAllTests() {
    console.log('ЗАПУСК ТЕСТОВ');
    const base = 'https://jsonplaceholder.typicode.com';

    try {
        // 1. GET /posts/1
        const post = await fetch(`${base}/posts/1`).then(r => r.json());
        runTest('GET /posts/1 возвращает post', post.id, 1);

        // 2. GET /users возвращает 10
        const users = await fetch(`${base}/users`).then(r => r.json());
        runTest('GET /users: 10 пользователей', users.length, 10);

        // 3. POST /posts создаёт
        const newPost = await fetch(`${base}/posts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'test', body: 'test', userId: 1 })
        }).then(r => r.json());
        runTest('POST /posts возвращает id', typeof newPost.id, 'number');

        // 4. PUT /posts/1 обновляет
        const updated = await fetch(`${base}/posts/1`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: 1, title: 'updated', body: 'x', userId: 1 })
        }).then(r => r.json());
        runTest('PUT /posts/1 обновляет title', updated.title, 'updated');

        // 5. DELETE /posts/1
        const delRes = await fetch(`${base}/posts/1`, { method: 'DELETE' });
        runTest('DELETE /posts/1 статус 200', delRes.status, 200);

        // 6. 404
        const notFound = await fetch(`${base}/posts/99999`);
        runTest('404: response.ok === false', notFound.ok, false);
        runTest('404: status === 404', notFound.status, 404);

        // 7. Параметры запроса
        const filtered = await fetch(`${base}/posts?userId=1`).then(r => r.json());
        runTest('Параметры userId=1', filtered.every(p => p.userId === 1), true);

        // 8. Заголовки ответа
        const res = await fetch(`${base}/posts/1`);
        runTest('Content-Type присутствует', res.headers.get('content-type') !== null, true);

        // 9. Promise.all
        const [a, b] = await Promise.all([
            fetch(`${base}/users/1`).then(r => r.json()),
            fetch(`${base}/posts/1`).then(r => r.json())
        ]);
        runTest('Promise.all: user.id', a.id, 1);
        runTest('Promise.all: post.id', b.id, 1);

        // 10. DOM-элементы
        runTest('#get-output существует', document.getElementById('get-output') !== null, true);
        runTest('#crud-output существует', document.getElementById('crud-output') !== null, true);
        runTest('#headers-output существует', document.getElementById('headers-output') !== null, true);

        console.log(`ИТОГ: ${passed} PASS, ${failed} FAIL`);

    } catch (error) {
        console.error('КРИТИЧЕСКАЯ ОШИБКА В ТЕСТАХ:', error);
    }
}

document.addEventListener('DOMContentLoaded', runAllTests);