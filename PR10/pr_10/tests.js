// Универсальная функция проверки
function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    const resultElement = document.createElement('div');
    resultElement.className = `test-result ${isEqual ? 'success' : 'error'}`;
    resultElement.innerHTML = `
        <strong>${testName}:</strong>
        ${isEqual ? 'УСПЕХ' : 'ОШИБКА'}
        <br>Ожидалось: ${JSON.stringify(expected)}
        <br>Получено: ${JSON.stringify(actual)}
    `;
    document.getElementById('testResults').appendChild(resultElement);
    console.log(`${testName}:`, isEqual ? 'УСПЕХ' : 'ОШИБКА', { expected, actual });
}

// Проверка, что функция выбрасывает исключение
function runThrowTest(testName, fn) {
    let threw = false;
    try { fn(); } catch (e) { threw = true; }
    const resultElement = document.createElement('div');
    resultElement.className = `test-result ${threw ? 'success' : 'error'}`;
    resultElement.innerHTML = `
        <strong>${testName}:</strong>
        ${threw ? 'УСПЕХ (исключение)' : 'ОШИБКА (исключения не было)'}
    `;
    document.getElementById('testResults').appendChild(resultElement);
}

function runAllTests() {
    console.log('=== ЗАПУСК ТЕСТОВ ===');

    // --- sum ---
    runTest('sum(1, 2, 3)', sum(1, 2, 3), 6);
    runTest('sum()', sum(), 0);
    runTest('sum(-5, 5, 0)', sum(-5, 5, 0), 0);
    runTest('sum(1.5, 2.5)', sum(1.5, 2.5), 4);

    // --- createUser ---
    runTest(
        'createUser({name:"Иван", age:25})',
        createUser({ name: 'Иван', age: 25 }),
        'Пользователь: Иван, возраст: 25, email: не указан'
    );
    runTest(
        'createUser({name:"Анна", age:30, email:"a@b.c"})',
        createUser({ name: 'Анна', age: 30, email: 'a@b.c' }),
        'Пользователь: Анна, возраст: 30, email: a@b.c'
    );

    // --- secretMessage ---
    const checkSecret = secretMessage('1234', 'Секрет');
    runTest('secretMessage правильный пароль', checkSecret('1234'), 'Секрет');
    runTest('secretMessage неверный пароль', checkSecret('0000'), 'Доступ запрещен');

    // --- compose ---
    const addOne = x => x + 1;
    const double = x => x * 2;
    const square = x => x * x;
    runTest('compose(addOne, double)(3)', compose(addOne, double)(3), 7); // double(3)=6, +1=7
    runTest('compose(square, addOne)(3)', compose(square, addOne)(3), 16); // addOne(3)=4, square=16
    runTest('compose()(5)', compose()(5), 5);

    // --- myMap ---
    runTest('myMap([1,2,3], x=>x*2)', myMap([1, 2, 3], x => x * 2), [2, 4, 6]);
    runTest('myMap([], x=>x*2)', myMap([], x => x * 2), []);
    runTest('myMap с индексом', myMap([10, 20], (x, i) => x + i), [10, 21]);

    // --- myFilter ---
    runTest('myFilter([1,2,3,4], x=>x%2===0)', myFilter([1, 2, 3, 4], x => x % 2 === 0), [2, 4]);
    runTest('myFilter([], x=>true)', myFilter([], x => true), []);

    // --- myReduce ---
    runTest('myReduce([1,2,3,4], (a,b)=>a+b)', myReduce([1, 2, 3, 4], (a, b) => a + b), 10);
    runTest('myReduce([1,2,3], (a,b)=>a+b, 100)', myReduce([1, 2, 3], (a, b) => a + b, 100), 106);
    runTest('myReduce([5], (a,b)=>a+b)', myReduce([5], (a, b) => a + b), 5);
    runThrowTest('myReduce([], (a,b)=>a+b) без initialValue', () => myReduce([], (a, b) => a + b));

    // --- curry ---
    const add3 = (a, b, c) => a + b + c;
    const curriedAdd = curry(add3);
    runTest('curry(add3)(1)(2)(3)', curriedAdd(1)(2)(3), 6);
    runTest('curry(add3)(1, 2)(3)', curriedAdd(1, 2)(3), 6);
    runTest('curry(add3)(1, 2, 3)', curriedAdd(1, 2, 3), 6);

    // --- memoize ---
    let calls = 0;
    const slowSquare = memoize(n => { calls++; return n * n; });
    slowSquare(4); slowSquare(4); slowSquare(4);
    runTest('memoize: результат', slowSquare(4), 16);
    runTest('memoize: количество вызовов', calls, 1);

    // --- debounce ---
    let debounceCount = 0;
    const debounced = debounce(() => { debounceCount++; }, 50);
    debounced(); debounced(); debounced();
    setTimeout(() => {
        runTest('debounce: вызов только 1 раз', debounceCount, 1);
    }, 100);

    // --- throttle ---
    let throttleCount = 0;
    const throttled = throttle(() => { throttleCount++; }, 100);
    throttled(); throttled(); throttled();
    runTest('throttle: вызов только 1 раз сразу', throttleCount, 1);

    // --- createValidator ---
    const passwordValidator = createValidator({
        minLength: 8,
        requireDigit: true,
        requireUppercase: true
    });
    runTest('валидатор: "Abcdefg1"', passwordValidator('Abcdefg1').valid, true);
    runTest('валидатор: "abcdefg1" (нет заглавной)', passwordValidator('abcdefg1').valid, false);
    runTest('валидатор: "Abcdefgh" (нет цифры)', passwordValidator('Abcdefgh').valid, false);
    runTest('валидатор: "Ab1" (короткий)', passwordValidator('Ab1').valid, false);

    console.log('=== ТЕСТИРОВАНИЕ ЗАВЕРШЕНО ===');
}

document.addEventListener('DOMContentLoaded', runAllTests);