let passed = 0;
let failed = 0;

function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    if (isEqual) passed++; else failed++;

    const div = document.createElement('div');
    div.className = `test-result ${isEqual ? 'test-success' : 'test-failure'}`;
    div.innerHTML = `
        <strong>${testName}</strong><br>
        ${isEqual ? 'PASS' : 'FAIL'}<br>
        Ожидалось: ${JSON.stringify(expected)}<br>
        Получено: ${JSON.stringify(actual)}
    `;
    (document.getElementById('testResults') || document.body).appendChild(div);
    console.log(`${isEqual ? 'PASS' : 'FAIL'}: ${testName}`, { expected, actual });
}

// Тесты

function runAllTests() {
    console.log('ЗАПУСК ТЕСТОВ');

    // --- Задание 1
    const card = createCard('Тест', 'Контент');
    runTest('createCard создаёт div.card', card.classList.contains('card'), true);
    runTest('createCard h4 = "Тест"', card.querySelector('h4').textContent, 'Тест');

    const ol = createList(['A', 'B', 'C']);
    runTest('createList создаёт ol с 3 li', ol.children.length, 3);

    // --- Задание 2
    runTest('countChildren = 3', countChildren(), 3);
    runTest('findSpecialChild', findSpecialChild(), 'Особый дочерний элемент');

    // --- Задание 3
    const styleTarget = document.getElementById('style-target');
    setupStyleToggle();
    document.getElementById('toggle-style').click();
    runTest('toggleStyle добавил active-style', styleTarget.classList.contains('active-style'), true);

    // --- Задание 4
    setupClickCounter();
    const clickBtn = document.getElementById('click-btn');
    clickBtn.click();
    clickBtn.click();
    runTest('clickCounter = 2', document.getElementById('click-counter').textContent, 'Кликов: 2');

    setupInputDisplay();
    const input = document.getElementById('text-input');
    input.value = 'Привет';
    input.dispatchEvent(new Event('input'));
    runTest('inputDisplay = "Привет"', document.getElementById('input-display').textContent, 'Привет');

    // --- Задание 5
    setupListEvents();
    const itemInput = document.getElementById('item-input');
    const dynamicList = document.getElementById('dynamic-list');

    itemInput.value = 'Первый';
    document.getElementById('add-item').click();
    runTest('addListItem добавил 1 элемент', dynamicList.children.length, 1);

    dynamicList.children[0].querySelector('.delete-btn').click();
    runTest('removeListItem удалил элемент', dynamicList.children.length, 0);

    // --- Задание 6
    runTest('validateForm: пустое имя', validateForm({ name: '', email: 'a@b.c', age: '20' }).name !== undefined, true);
    runTest('validateForm: всё верно', validateForm({ name: 'Иван', email: 'a@b.c', age: '20' }), null);

    // Итог
    console.log(`=== ИТОГ: ${passed} PASS, ${failed} FAIL ===`);
}

document.addEventListener('DOMContentLoaded', runAllTests);