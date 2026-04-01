for (let i = 0; i < 5; i++) {
    console.log(i);
}

for (let a = 1; a <= 10; a++) {
    console.log(a);
}

let count = 0;
while (count < 3) {
    console.log("Count:", count);
    count++;
}

let number = 5;
while (number >= 0) {
    console.log(number);
    number=number-1;
}

let doValue = 0;
do {
    console.log("Value: ", doValue);
    doValue++;
} while (doValue < 3);

for (let i = 0; i < 10; i++) {
    if (i === 5) {
        break;
    }
    console.log(i);
}

for (let i = 0; i < 10; i++) {
    if (i !== 5) {
        console.log(i);
    }
    if (i === 9) {
        break;
    }
}
let stars = 0;
let star = "";
while (stars < 5) {
    star=star + "*"
    console.log(star);
    stars += 1;
}

function sum(a,b) {
    return a + b;
}
console.log(sum(3,5));

function multiply(a,b) {
    return a * b;
}
console.log(sum(3,5));

function sayHello(name) {
    console.log(`Hello, ${name}`);
}
sayHello("Тимофей");

function printInfo(name, age) {
    console.log(`Name: ${name}. Age: ${age}`);
}
printInfo("Danny", 19);

function greet(name = "Гость") {
    console.log("Привет, " + name);
}
greet();
greet("Анастасия");

function calculateDiscount(price, percent = 10) {
    let finalPrice = price - (price*(percent/100));
    console.log(finalPrice); 
}
calculateDiscount(100, 20);

const add = function (a, b) {
    return a + b;
};
console.log(add(2,3));

function makeCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}
const counter = makeCounter();
console.log(counter());
console.log(counter());
console.log(counter());

function sumFunc(a,b) {
    return a+b;
}

const sumFunc2 = (a,b) => a + b;

const double = x => x * 2;

const sumFunc3 = (a, b) => a + b;

const sayGreeting = () => console.log("Hello");

const square = x => x * x;

const calculate = (a, b) => {
    let result = a + b;
    return result * 2;
};

let numbersArr = [1, 2, 3, 4, 5];
console.log(numbersArr);

console.log(numbersArr[0]);
console.log(numbersArr[1]);

console.log(numbersArr.lengh);

numbersArr.push(10);
console.log(numbersArr);

numbersArr.pop();
console.log(numbersArr);

let numbers2 = [10, 20, 30];
for (let i = 0; i < numbers2.length; i++) {
    console.log(numbers2[i]);
}

for (let value of numbers2) {
    console.log(value);
}

let mixedArray = [1, "text", true, 3.14];
console.log(mixedArray);

console.log(numbersArr.includes(1));
console.log(numbersArr.indexOf(2));

// console.log(fruits.includes("яблоко"));
// console.log(fruits.includes("манго"));

let cities = ["Волгоград", "Нью-Йорк", "Пуэрто-Рико", "Воронеж", "Кострома"];
if (cities.includes("Нью-Йорк") === true) {
    console.log("Нью-Йорк находится в списке. Индекс: ", cities.indexOf("Нью-Йорк"));
} else {
    console.log("Этого города нет в списке.")
}

let user2 = {
    name: "Ivan",
    age: 20,
    isStudent: true,
    sayHello: function() {
        console.log(`Hello, my name is ${name}`);
    },
};

console.log(user2);

console.log(user2.name);
console.log(user2.age);

console.log(user2["name"]);

let book = {
    title: "Game of Thrones",
    author: "George R.R. Martin",
    year: 1993
}

console.log(book.title);
console.log(book.author);
console.log(book.year);

book.year = 1994;

user2.age = 30;
user2.name = "Кирилл";
delete user2.isStudent;
console.log(user2);

user2.sayHello();

let car = {
    brand: "Mustang",
    year: 2015,
    getInfo: function() {
        console.log(`Brand: ${car.brand}, year: ${car.year}.`);
    },
}

for (let key in user2) {
    console.log(key + ": " + user2[key]);
}

let product = {
    brand: "Apple",
    model: "iPhone 16 Pro Max",
    year: 2024
}

for (key in product) {
    console.log(key + ": " + product[key]);
}

let student = {
    name: "Григорий",
    skills: ["HTML", "CSS", "JS"],
    address: {
        city: "Волжский",
        street: "Пушкина",
    },
};

console.log(student.skills[0]);
console.log(student.address.city);

