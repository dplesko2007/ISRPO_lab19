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