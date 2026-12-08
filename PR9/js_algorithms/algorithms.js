// Числа

// Временная сложность: O(sqrt(n)) - квадратичная (оптимизированная)
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// Временная сложность: O(n) - линейная
function factorial(n) {
    if (n < 0) return "Ошибка";
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
}

// Временная сложность: O(n) - линейная
function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let arr = [0, 1];
    for (let i = 2; i < n; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }
    return arr;
}

// Временная сложность: O(log(min(a, b))) - логарифмическая
function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// Строки

// Временная сложность: O(n) - линейная
function isPalindrome(str) {
    const clean = str.toLowerCase().replace(/[^а-яёa-z0-9]/g, '');
    return clean === clean.split('').reverse().join('');
}

// Временная сложность: O(n) - линейная
function countVowels(str) {
    const vowels = "аеёиоуыэюяaeiouy";
    return str.toLowerCase().split('').filter(char => vowels.includes(char)).length;
}

// Временная сложность: O(n) - линейная
function reverseString(str) {
    let result = "";
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}

// Временная сложность: O(n log n) - из-за сортировки массива (sort)
function findLongestWord(sentence) {
    const words = sentence.split(' ');
    words.sort((a, b) => b.length - a.length);
    return words[0].replace(/[.,!?;:]/g, '');
}

// Массивы

// Временная сложность: O(n) - линейная
function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

// Временная сложность: O(n) - линейная (благодаря Set)
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

// Временная сложность: O(n²) - квадратичная (вложенные циклы)
function bubbleSort(arr) {
    let a = [...arr];
    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < a.length - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
            }
        }
    }
    return a;
}

// Временная сложность: O(log n) - логарифмическая
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

// Утилиты

// Временная сложность: O(1) - константная (встроенный метод toFixed)
function formatCurrency(amount) {
    return amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
}

// Временная сложность: O(1) - константная (простая проверка строки)
function isValidEmail(email) {
    return email.includes('@') && email.includes('.');
}

// Временная сложность: O(n) - линейная (зависит от длины пароля)
function generatePassword(length = 8) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let pass = "";
    for (let i = 0; i < length; i++) {
        pass += chars[Math.floor(Math.random() * chars.length)];
    }
    return pass;
}