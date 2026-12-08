let passed = 0;
let failed = 0;

function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    if (isEqual) passed++; else failed++;
    console.log(`${isEqual ? 'PASS' : 'FAIL'}: ${testName}`, { expected, actual });
}

async function runAllTests() {
    console.log('ЗАПУСК ТЕСТОВ');

    // 1. createBasicPromise(true)
    const p1 = await createBasicPromise(true);
    runTest('createBasicPromise(true)', p1, 'Успех!');

    // 2. createBasicPromise(false) — должно отклониться
    try {
        await createBasicPromise(false);
        runTest('createBasicPromise(false) должна упасть', false, true);
    } catch (err) {
        runTest('createBasicPromise(false) ошибка', err.message, 'Ошибка!');
    }

    // 3. delayWithPromise резолвится
    const start = Date.now();
    await delayWithPromise(100);
    const elapsed = Date.now() - start;
    runTest('delayWithPromise задерживает', elapsed >= 90, true);

    // 4. Promise.all работает
    const delay = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));
    const allResult = await Promise.all([delay(50, 1), delay(50, 2), delay(50, 3)]);
    runTest('Promise.all', allResult, [1, 2, 3]);

    // 5. Promise.race возвращает первое
    const raceResult = await Promise.race([delay(50, 'быстро'), delay(200, 'медленно')]);
    runTest('Promise.race', raceResult, 'быстро');

    // 6. Promise.allSettled фиксирует ошибки
    const settled = await Promise.allSettled([delay(50, 'ok'), Promise.reject(new Error('bad'))]);
    runTest('Promise.allSettled статусы', settled.map(s => s.status), ['fulfilled', 'rejected']);

    // 7. DOM-элементы существуют
    runTest('#promise-output', document.getElementById('promise-output') !== null, true);
    runTest('#async-output', document.getElementById('async-output') !== null, true);
    runTest('#api-output', document.getElementById('api-output') !== null, true);
    runTest('#parallel-output', document.getElementById('parallel-output') !== null, true);

    console.log(`ИТОГ: ${passed} PASS, ${failed} FAIL`);
}

document.addEventListener('DOMContentLoaded', runAllTests);