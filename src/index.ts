export {}; /
// Завдання 1
let age: number = 50;
let name: string = 'Max';
let toggle: boolean = true;
let empty: null = null;
let notInitialize: undefined = undefined;
let callback: (a: number) => number = (a) => 100 + a;

// Завдання 2
let anything: any = -20;
anything = 'Text';
anything = {};

// Завдання 3
let some: unknown;
some = 'Text';
let str: string;
if (typeof some === 'string') {
  str = some;
  console.log('Рядок:', str);
}

// Завдання 5
const person: readonly [string, number] = ['Max', 21];

// Завдання 6
enum LoadingStatus {
  LOADING = 'LOADING',
  READY = 'READY',
}
const loadingStatus: LoadingStatus = LoadingStatus.READY;

// Завдання 7
let stringOrNumber: string | number = 'Hello';
stringOrNumber = 42;

// Завдання 8
let control: 'enable' | 'disable' = 'enable';
control = 'disable';

// Завдання 9
function showMessage(message: string): void {
  console.log(message);
}

function calc(num1: number, num2: number): number {
  return num1 + num2;
}

function customError(): never {
  throw new Error('Error');
}

// Завдання 10
type Page = {
  title: string;
  likes: number;
  accounts: string[];
  status: 'open' | 'close';
  details?: {
    createAt: Date;
    updateAt: Date;
  };
};

const page1: Page = {
  title: 'The awesome page',
  likes: 100,
  accounts: ['Max', 'Anton', 'Nikita'],
  status: 'open',
  details: {
    createAt: new Date('2021-01-01'),
    updateAt: new Date('2021-05-01'),
  },
};

const page2: Page = {
  title: 'Python or Js',
  likes: 5,
  accounts: ['Alex'],
  status: 'close',
};


showMessage(`Вік: ${age}; перемикач: ${toggle}; статус: ${loadingStatus}`);
console.log('Результат calc:', calc(10, 20));
console.log('Кортеж person:', person);
console.log('Сторінки:', page1, page2);
console.log('Змінні:', anything, stringOrNumber, control, callback(5));

