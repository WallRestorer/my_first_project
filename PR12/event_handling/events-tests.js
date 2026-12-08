let passed = 0;
let failed = 0;

function runTest(testName, actual, expected) {
    const isEqual = JSON.stringify(actual) === JSON.stringify(expected);
    if (isEqual) passed++; else failed++;
    console.log(`${isEqual ? 'PASS' : 'FAIL'}: ${testName}`, { expected, actual });
}

function runAllTests() {
    console.log('ЗАПУСК ТЕСТОВ');

    // 1. Кнопка
    const btn = document.getElementById('basic-btn');
    btn.click();
    runTest('basic-btn изменил статус', document.getElementById('basic-output').textContent.includes('кнопка нажата'), true);

    // 2. Клавиатура
    const input = document.getElementById('key-input');
    const event = new KeyboardEvent('keydown', { key: 's', code: 'KeyS', ctrlKey: true, bubbles: true });
    input.dispatchEvent(event);
    runTest('keydown Ctrl+S перехвачен', document.getElementById('key-output').textContent, 'Перехвачено: Ctrl + S');

    // 3. Делегирование — удаление
    const list = document.getElementById('item-list');
    const before = list.children.length;
    list.querySelector('.delete').click();
    runTest('делегирование: удаление элемента', list.children.length, before - 1);

    // 4. Предотвращение
    const link = document.getElementById('prevent-link');
    link.click();
    runTest('preventDefault на ссылке', document.getElementById('prevention-output').textContent.includes('отменён'), true);

    // 5. Кастомное событие
    document.getElementById('trigger-custom').click();
    runTest('кастомное событие получено', document.getElementById('custom-output').textContent.includes('Привет из CustomEvent'), true);

    // 7. Таймер — проверка, что запускается и останавливается
    document.getElementById('start-timer').click();
    runTest('таймер запущен', document.getElementById('async-output').textContent, 'Таймер запущен');
    document.getElementById('stop-timer').click();
    runTest('таймер остановлен', document.getElementById('async-output').textContent.includes('остановлен'), true);

    console.log(`ИТОГ: ${passed} PASS, ${failed} FAIL`);
}

document.addEventListener('DOMContentLoaded', runAllTests);