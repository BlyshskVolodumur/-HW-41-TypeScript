"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/;
// Завдання 1
var age = 50;
var name = 'Max';
var toggle = true;
var empty = null;
var notInitialize = undefined;
var callback = function (a) { return 100 + a; };
// Завдання 2
var anything = -20;
anything = 'Text';
anything = {};
// Завдання 3
var some;
some = 'Text';
var str;
if (typeof some === 'string') {
    str = some;
    console.log('Рядок:', str);
}
// Завдання 5
var person = ['Max', 21];
// Завдання 6
var LoadingStatus;
(function (LoadingStatus) {
    LoadingStatus["LOADING"] = "LOADING";
    LoadingStatus["READY"] = "READY";
})(LoadingStatus || (LoadingStatus = {}));
var loadingStatus = LoadingStatus.READY;
// Завдання 7
var stringOrNumber = 'Hello';
stringOrNumber = 42;
// Завдання 8
var control = 'enable';
control = 'disable';
// Завдання 9
function showMessage(message) {
    console.log(message);
}
function calc(num1, num2) {
    return num1 + num2;
}
function customError() {
    throw new Error('Error');
}
var page1 = {
    title: 'The awesome page',
    likes: 100,
    accounts: ['Max', 'Anton', 'Nikita'],
    status: 'open',
    details: {
        createAt: new Date('2021-01-01'),
        updateAt: new Date('2021-05-01'),
    },
};
var page2 = {
    title: 'Python or Js',
    likes: 5,
    accounts: ['Alex'],
    status: 'close',
};
showMessage("\u0412\u0456\u043A: ".concat(age, "; \u043F\u0435\u0440\u0435\u043C\u0438\u043A\u0430\u0447: ").concat(toggle, "; \u0441\u0442\u0430\u0442\u0443\u0441: ").concat(loadingStatus));
console.log('Результат calc:', calc(10, 20));
console.log('Кортеж person:', person);
console.log('Сторінки:', page1, page2);
console.log('Змінні:', anything, stringOrNumber, control, callback(5));
//# sourceMappingURL=index.js.map