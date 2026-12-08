// Сумма любого количества аргументов (rest parameters).
 
function sum(...numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

// Создание пользователя с деструктуризацией параметра.
 
function createUser({ name, age, email = 'не указан' }) {
    return `Пользователь: ${name}, возраст: ${age}, email: ${email}`;
}

// Замыкание: возвращает функцию проверки пароля.

function secretMessage(password, message) {
    return function (inputPassword) {
        return inputPassword === password ? message : 'Доступ запрещен';
    };
}

// Композиция функций: compose(f, g, h)(x) = f(g(h(x))).

function compose(...functions) {
    return function (value) {
        let result = value;
        for (let i = functions.length - 1; i >= 0; i--) {
            result = functions[i](result);
        }
        return result;
    };
}

// Аналог Array.prototype.map.

function myMap(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }
    return result;
}

// Аналог Array.prototype.filter.

function myFilter(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }
    }
    return result;
}

// Аналог Array.prototype.reduce (с поддержкой initialValue).

function myReduce(array, callback, initialValue) {
    let accumulator;
    let startIndex;

    if (arguments.length >= 3) {
        accumulator = initialValue;
        startIndex = 0;
    } else {
        if (array.length === 0) {
            throw new TypeError('Reduce of empty array with no initial value');
        }
        accumulator = array[0];
        startIndex = 1;
    }

    for (let i = startIndex; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }
    return accumulator;
}

// Каррирование функции.

function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn.apply(this, args);
        }
        return function (...nextArgs) {
            return curried.apply(this, args.concat(nextArgs));
        };
    };
}

// Мемоизация результата функции.

function memoize(fn) {
    const cache = new Map();
    return function (...args) {
        const key = JSON.stringify(args);
        if (cache.has(key)) {
            return cache.get(key);
        }
        const result = fn.apply(this, args);
        cache.set(key, result);
        return result;
    };
}

// Дебаунсинг: вызов только после паузы delay мс.

function debounce(fn, delay) {
    let timerId = null;
    return function (...args) {
        const context = this;
        clearTimeout(timerId);
        timerId = setTimeout(function () {
            fn.apply(context, args);
        }, delay);
    };
}

// Троттлинг: не чаще одного вызова за interval мс.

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

// Валидатор: возвращает функцию проверки пароля/строки. options: { minLength, requireDigit, requireUppercase }

function createValidator(options = {}) {
    const {
        minLength = 0,
        requireDigit = false,
        requireUppercase = false
    } = options;

    return function (value) {
        const errors = [];

        if (typeof value !== 'string') {
            return { valid: false, errors: ['Значение должно быть строкой'] };
        }

        if (value.length < minLength) {
            errors.push(`Минимальная длина: ${minLength}`);
        }
        if (requireDigit && !/\d/.test(value)) {
            errors.push('Должна быть хотя бы одна цифра');
        }
        if (requireUppercase && !/[A-ZА-ЯЁ]/.test(value)) {
            errors.push('Должна быть хотя бы одна заглавная буква');
        }

        return { valid: errors.length === 0, errors };
    };
}