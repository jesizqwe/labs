// ЗАДАНИЕ 1

// 1.1 Функция для получения последней цифры как английского слова
function getLastDigitAsWord(number) {
    const lastDigit = Math.abs(number) % 10;
    const digitWords = [
        "zero", "one", "two", "three", "four", 
        "five", "six", "seven", "eight", "nine"
    ];
    return digitWords[lastDigit];
}

// 1.2 Функция для переворота цифр числа
function reverseNumber(number) {
    const isNegative = number < 0;
    let num = Math.abs(number);
    let reversed = 0;
    
    while (num > 0) {
        const digit = num % 10;
        reversed = reversed * 10 + digit;
        num = Math.floor(num / 10);
    }
    
    return isNegative ? -reversed : reversed;
}

// ЗАДАНИЕ 2

// Функция для поиска всех вхождений слова в текст
function findWordOccurrences(text, word) {
    if (!text || !word) return [];
    
    const occurrences = [];
    let index = text.indexOf(word);
    
    while (index !== -1) {
        occurrences.push(index);
        index = text.indexOf(word, index + 1);
    }
    
    return occurrences;
}

// ЗАДАНИЕ 3

// 3.1 Функция удаления элементов из массива (добавляем в прототип)
Array.prototype.remove = function(value) {
    for (let i = this.length - 1; i >= 0; i--) {
        if (this[i] === value) {
            this.splice(i, 1);
        }
    }
    return this;
};

// 3.2 Функция проверки наличия свойства в объекте
function hasProperty(obj, property) {
    return obj.hasOwnProperty(property);
}

// ЗАДАНИЕ 4

// 4.1 Функция поиска самого молодого человека
function findYoungest(persons) {
    if (!persons || persons.length === 0) return null;
    
    let youngest = persons[0];
    for (let i = 1; i < persons.length; i++) {
        if (persons[i].age < youngest.age) {
            youngest = persons[i];
        }
    }
    return youngest;
}

// 4.2 Функция глубокого копирования объекта
function deepCopy(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }
    
    if (obj instanceof Date) {
        return new Date(obj.getTime());
    }
    
    if (obj instanceof Array) {
        return obj.map(item => deepCopy(item));
    }
    
    if (obj instanceof Object) {
        const copy = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                copy[key] = deepCopy(obj[key]);
            }
        }
        return copy;
    }
}

// ========== ФУНКЦИИ ДЛЯ ИНТЕРФЕЙСА ==========

// Задание 1.1
function getLastDigitWord() {
    const input = document.getElementById('number1');
    const resultDiv = document.getElementById('result1');
    
    const number = parseInt(input.value);
    
    if (isNaN(number)) {
        resultDiv.textContent = "❌ Пожалуйста, введите корректное число";
        return;
    }
    
    const result = getLastDigitAsWord(number);
    resultDiv.textContent = `✅ Последняя цифра числа ${number} - "${result}"`;
}

// Задание 1.2
function reverseDigits() {
    const input = document.getElementById('number2');
    const resultDiv = document.getElementById('result2');
    
    const number = parseInt(input.value);
    
    if (isNaN(number)) {
        resultDiv.textContent = "❌ Пожалуйста, введите корректное число";
        return;
    }
    
    const result = reverseNumber(number);
    resultDiv.textContent = `✅ Число ${number} после переворота: ${result}`;
}

// Задание 2
function findWordOccurrencesUI() {
    const textInput = document.getElementById('textInput');
    const wordInput = document.getElementById('wordInput');
    const resultDiv = document.getElementById('result3');
    
    const text = textInput.value.trim();
    const word = wordInput.value.trim();
    
    if (!text || !word) {
        resultDiv.textContent = "❌ Пожалуйста, заполните оба поля";
        return;
    }
    
    const occurrences = findWordOccurrences(text, word);
    
    if (occurrences.length === 0) {
        resultDiv.textContent = `❌ Слово "${word}" не найдено в тексте`;
    } else {
        resultDiv.textContent = `✅ Слово "${word}" найдено в позициях: [${occurrences.join(', ')}]\nВсего вхождений: ${occurrences.length}`;
    }
}

// Задание 3.1
function removeFromArray() {
    const removeValueInput = document.getElementById('removeValue');
    const resultDiv = document.getElementById('result4');
    
    let value = removeValueInput.value.trim();
    
    // Пробуем преобразовать в число, если возможно
    if (!isNaN(value) && value !== '') {
        value = Number(value);
    }
    
    const arr = [1, 2, 1, 4, 1, 3, 4, 1, 111, 3, 2, 1, "1"];
    const originalArray = [...arr];
    
    arr.remove(value);
    
    resultDiv.textContent = `✅ Исходный массив: [${originalArray.join(', ')}]\n` +
                          `🗑️ Удаляем значение: ${value}\n` +
                          `📊 Результат: [${arr.join(', ')}]`;
}

// Задание 3.2
function checkProperty() {
    const objInput = document.getElementById('objInput');
    const propInput = document.getElementById('propInput');
    const resultDiv = document.getElementById('result5');
    
    try {
        const obj = JSON.parse(objInput.value || '{}');
        const property = propInput.value.trim();
        
        if (!property) {
            resultDiv.textContent = "❌ Пожалуйста, введите имя свойства";
            return;
        }
        
        const hasProp = hasProperty(obj, property);
        
        resultDiv.textContent = `✅ Объект: ${JSON.stringify(obj)}\n` +
                              `🔍 Свойство "${property}": ${hasProp ? 'НАЙДЕНО' : 'НЕ НАЙДЕНО'}`;
    } catch (error) {
        resultDiv.textContent = "❌ Ошибка в формате JSON. Пожалуйста, проверьте ввод";
    }
}

// Задание 4.1
function findYoungestPerson() {
    const personsInput = document.getElementById('personsInput');
    const resultDiv = document.getElementById('result6');
    
    try {
        const persons = JSON.parse(personsInput.value || '[]');
        
        if (!Array.isArray(persons) || persons.length === 0) {
            resultDiv.textContent = "❌ Пожалуйста, введите корректный массив лиц";
            return;
        }
        
        const youngest = findYoungest(persons);
        
        resultDiv.textContent = `✅ Самый молодой человек:\n` +
                              `👤 Имя: ${youngest.firstName} ${youngest.lastName}\n` +
                              `🎂 Возраст: ${youngest.age} лет`;
    } catch (error) {
        resultDiv.textContent = "❌ Ошибка в формате JSON. Пожалуйста, проверьте ввод";
    }
}

// Задание 4.2
function performDeepCopy() {
    const copyObjInput = document.getElementById('copyObjInput');
    const resultDiv = document.getElementById('result7');
    
    try {
        const originalObj = JSON.parse(copyObjInput.value || '{}');
        const copiedObj = deepCopy(originalObj);
        
        resultDiv.textContent = `✅ Исходный объект:\n${JSON.stringify(originalObj, null, 2)}\n\n` +
                              `📋 Глубокая копия:\n${JSON.stringify(copiedObj, null, 2)}\n\n` +
                              `🔍 Проверка: ${originalObj === copiedObj ? '❌ Это одна и та же ссылка' : '✅ Это разные объекты (глубокая копия)'}`;
    } catch (error) {
        resultDiv.textContent = "❌ Ошибка в формате JSON. Пожалуйста, проверьте ввод";
    }
}

// Добавляем обработчики для клавиши Enter
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const button = this.closest('.task-card').querySelector('button');
            if (button) button.click();
        }
    });
});

// Заполняем некоторые поля примерами для удобства тестирования
window.addEventListener('load', function() {
    document.getElementById('textInput').value = "This is a test text for testing the test function";
    document.getElementById('wordInput').value = "test";
    document.getElementById('objInput').value = '{"name": "John", "age": 30, "city": "New York"}';
    document.getElementById('personsInput').value = '[{"firstName": "Gosho", "lastName": "Petrov", "age": 32}, {"firstName": "Bay", "lastName": "Ivan", "age": 81}, {"firstName": "Anna", "lastName": "Smith", "age": 25}]';
    document.getElementById('copyObjInput').value = '{"user": {"name": "John", "hobbies": ["reading", "swimming"], "address": {"city": "New York", "zip": "10001"}}}';
});