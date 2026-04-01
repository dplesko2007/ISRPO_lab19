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

