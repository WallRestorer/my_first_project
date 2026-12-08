// ЗАДАЧА 1: БАЗОВЫЕ ОБРАБОТЧИКИ

function setupBasicEvents() {
    const btn = document.getElementById('basic-btn');
    const output = document.getElementById('basic-output');
    const colorBox = document.getElementById('color-box');
    const mouseOutput = document.getElementById('mouse-output');

    btn.addEventListener('click', function () {
        output.textContent = `Статус: кнопка нажата (${new Date().toLocaleTimeString()})`;
    });

    colorBox.addEventListener('mouseenter', function () {
        colorBox.style.background = '#ffd6d6';
        colorBox.textContent = 'Курсор внутри!';
    });

    colorBox.addEventListener('mouseleave', function () {
        colorBox.style.background = '#e8ecff';
        colorBox.textContent = 'Наведи курсор';
    });

    document.addEventListener('mousemove', function (event) {
        mouseOutput.textContent = `Координаты мыши: X=${event.clientX}, Y=${event.clientY}`;
    });
}

// ЗАДАЧА 2: СОБЫТИЯ КЛАВИАТУРЫ

function setupKeyboardEvents() {
    const input = document.getElementById('key-input');
    const output = document.getElementById('key-output');

    input.addEventListener('keydown', function (event) {
        output.textContent = `Нажата: ${event.key} (код: ${event.code})`;

        // Ctrl + S
        if (event.ctrlKey && event.key === 's') {
            event.preventDefault();
            output.textContent = 'Перехвачено: Ctrl + S';
        }
        // Alt + C
        if (event.altKey && event.key === 'c') {
            event.preventDefault();
            output.textContent = 'Перехвачено: Alt + C';
        }
        // Shift + A
        if (event.shiftKey && event.key === 'A') {
            output.textContent = 'Перехвачено: Shift + A';
        }
    });
}

// ЗАДАЧА 3: ДЕЛЕГИРОВАНИЕ СОБЫТИЙ

function setupDelegation() {
    const list = document.getElementById('item-list');
    const addBtn = document.getElementById('add-item-btn');
    let nextId = 11;

    // Делегирование: один обработчик на весь список
    list.addEventListener('click', function (event) {
        // Клик по крестику — удаляем элемент
        if (event.target.classList.contains('delete')) {
            const item = event.target.closest('.item');
            if (item) item.remove();
        }
        // Клик по самому элементу — подсвечиваем
        else if (event.target.classList.contains('item')) {
            event.target.style.background = '#d4edda';
            setTimeout(function () {
                event.target.style.background = '';
            }, 500);
        }
    });

    addBtn.addEventListener('click', function () {
        const item = document.createElement('div');
        item.className = 'item';
        item.dataset.id = nextId++;
        item.innerHTML = `Элемент ${item.dataset.id} <span class="delete">x</span>`;
        list.appendChild(item);
    });
}

// ======================================================
// ЗАДАЧА 4: ПРЕДОТВРАЩЕНИЕ ПОВЕДЕНИЯ
// ======================================================

function setupPrevention() {
    const link = document.getElementById('prevent-link');
    const form = document.getElementById('prevent-form');
    const output = document.getElementById('prevention-output');

    link.addEventListener('click', function (event) {
        event.preventDefault();
        output.textContent = 'Переход по ссылке отменён (preventDefault)';
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        output.textContent = 'Отправка формы отменена (preventDefault)';
    });
}

// ЗАДАЧА 5: КАСТОМНЫЕ СОБЫТИЯ

function setupCustomEvents() {
    const triggerBtn = document.getElementById('trigger-custom');
    const multipleBtn = document.getElementById('multiple-listeners');
    const output = document.getElementById('custom-output');
    const target = document.getElementById('task5');

    // Слушатель кастомного события
    target.addEventListener('myCustomEvent', function (event) {
        output.textContent = `Кастомное событие получено! Данные: ${event.detail.message}`;
    });

    triggerBtn.addEventListener('click', function () {
        const event = new CustomEvent('myCustomEvent', {
            detail: { message: 'Привет из CustomEvent!' }
        });
        target.dispatchEvent(event);
    });

    multipleBtn.addEventListener('click', function () {
        // Добавляем три независимых обработчика
        target.addEventListener('myCustomEvent', function () {
            console.log('Слушатель 1 сработал');
        });
        target.addEventListener('myCustomEvent', function () {
            console.log('Слушатель 2 сработал');
        });
        target.addEventListener('myCustomEvent', function () {
            console.log('Слушатель 3 сработал');
        });
        output.textContent = 'Добавлено 3 обработчика. Нажмите "Запустить кастомное событие".';
    });
}

// ЗАДАЧА 6: ЗАГРУЗКА И ОШИБКИ

function setupLoadingEvents() {
    const loadBtn = document.getElementById('load-image');
    const errorBtn = document.getElementById('load-error');
    const container = document.getElementById('image-container');
    const output = document.getElementById('loading-output');

    loadBtn.addEventListener('click', function () {
        container.innerHTML = '';
        output.textContent = 'Статус загрузки: загрузка...';

        const img = document.createElement('img');
        // Используем встроенную data-URI картинку, чтобы не зависеть от интернета
        img.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMTAwIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzRhNmNmNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsPSJ3aGl0ZSIgZm9udC1zaXplPSIxOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSI+SW1hZ2U8L3RleHQ+PC9zdmc+';

        img.addEventListener('load', function () {
            output.textContent = 'Статус загрузки: изображение успешно загружено';
        });

        img.addEventListener('error', function () {
            output.textContent = 'Статус загрузки: ошибка загрузки изображения';
        });

        container.appendChild(img);
    });

    errorBtn.addEventListener('click', function () {
        container.innerHTML = '';
        output.textContent = 'Статус загрузки: загрузка битого URL...';

        const img = document.createElement('img');
        img.src = 'https://this-domain-does-not-exist-12345.com/broken.jpg';

        img.addEventListener('load', function () {
            output.textContent = 'Статус загрузки: неожиданно загрузилось';
        });

        img.addEventListener('error', function () {
            output.textContent = 'Статус загрузки: ошибка загрузки (событие error)';
        });

        container.appendChild(img);
    });
}

// ЗАДАЧА 7: ТАЙМЕРЫ, DEBOUNCE, THROTTLE

function setupTimersAndAsync() {
    const startBtn = document.getElementById('start-timer');
    const stopBtn = document.getElementById('stop-timer');
    const timerOutput = document.getElementById('timer-output');
    const asyncOutput = document.getElementById('async-output');

    let seconds = 0;
    let intervalId = null;

    startBtn.addEventListener('click', function () {
        if (intervalId !== null) return; // уже запущен
        intervalId = setInterval(function () {
            seconds++;
            timerOutput.textContent = `Таймер: ${seconds} сек.`;
        }, 1000);
        asyncOutput.textContent = 'Таймер запущен';
    });

    stopBtn.addEventListener('click', function () {
        if (intervalId !== null) {
            clearInterval(intervalId);
            intervalId = null;
            asyncOutput.textContent = `Таймер остановлен на ${seconds} сек.`;
        }
    });

    // Debounce: срабатывает через 500 мс после последнего клика
    function debounce(fn, delay) {
        let timerId = null;
        return function (...args) {
            clearTimeout(timerId);
            timerId = setTimeout(() => fn.apply(this, args), delay);
        };
    }

    const onDebounce = debounce(function () {
        asyncOutput.textContent = `Debounce сработал в ${new Date().toLocaleTimeString()}`;
    }, 500);

    document.getElementById('debounce-btn').addEventListener('click', onDebounce);

    // Throttle: не чаще одного раза в 500 мс
    function throttle(fn, interval) {
        let lastCall = 0;
        return function (...args) {
            const now = Date.now();
            if (now - lastCall >= interval) {
                lastCall = now;
                return fn.apply(this, args);
            }
        };
    }

    const onThrottle = throttle(function () {
        asyncOutput.textContent = `Throttle сработал в ${new Date().toLocaleTimeString()}`;
    }, 500);

    document.getElementById('throttle-btn').addEventListener('click', onThrottle);
}

// ИНИЦИАЛИЗАЦИЯ

function initializeApp() {
    setupBasicEvents();
    setupKeyboardEvents();
    setupDelegation();
    setupPrevention();
    setupCustomEvents();
    setupLoadingEvents();
    setupTimersAndAsync();
    console.log('Приложение инициализировано!');
}

document.addEventListener('DOMContentLoaded', initializeApp);