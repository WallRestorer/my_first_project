function checkTest(name, actual, expected) {
    const isSuccess = JSON.stringify(actual) === JSON.stringify(expected);
    const color = isSuccess ? 'green' : 'red';

    console.log(`%c${icon} ${name}`, `color: ${color}; font-weight: bold;`);
    
    const div = document.createElement('div');
    div.className = `test-card ${isSuccess ? 'success' : 'error'}`;
    div.innerHTML = `<strong>${icon} ${name}</strong><br>
                     Ожидалось: ${JSON.stringify(expected)}<br>
                     Получено: ${JSON.stringify(actual)}`;
    document.getElementById('resultsContainer').appendChild(div);
}

function runTests() {
    console.log('ТЕСТЫ');
    
    checkTest('isPrime(7)', isPrime(7), true);
    checkTest('isPrime(10)', isPrime(10), false);
    checkTest('factorial(5)', factorial(5), 120);
    checkTest('gcd(54, 24)', gcd(54, 24), 6);
    checkTest('fibonacci(6)', fibonacci(6), [0, 1, 1, 2, 3, 5]);
    
    checkTest('isPalindrome("А роза упала на лапу Азора")', isPalindrome("А роза упала на лапу Азора"), true);
    checkTest('countVowels("JavaScript")', countVowels("JavaScript"), 3);
    checkTest('reverseString("hello")', reverseString("hello"), "olleh");
    checkTest('findLongestWord("Самое длинное слово в предложении")', findLongestWord("Самое длинное слово в предложении"), "предложении");
    
    checkTest('findMax([3, 7, 2, 9, 1])', findMax([3, 7, 2, 9, 1]), 9);
    checkTest('removeDuplicates([1, 2, 2, 3, 4, 4, 5])', removeDuplicates([1, 2, 2, 3, 4, 4, 5]), [1, 2, 3, 4, 5]);
    checkTest('bubbleSort([64, 34, 25, 12, 22, 11, 90])', bubbleSort([64, 34, 25, 12, 22, 11, 90]), [11, 12, 22, 25, 34, 64, 90]);
    checkTest('binarySearch([1, 3, 5, 7, 9], 5)', binarySearch([1, 3, 5, 7, 9], 5), 2);
    
    checkTest('formatCurrency(1234.56)', formatCurrency(1234.56), "1 234.56 ₽");
    checkTest('isValidEmail("test@example.com")', isValidEmail("test@example.com"), true);
    checkTest('isValidEmail("invalid.email")', isValidEmail("invalid.email"), false);
}

document.addEventListener('DOMContentLoaded', () => {
    runTests();
    console.log('Сгенерированный пароль:', generatePassword(12));
});