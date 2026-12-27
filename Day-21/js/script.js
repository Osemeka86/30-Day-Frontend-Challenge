//---------------------Arithmetic operators and shortcuts---------
let firstNumber = 8;
let secondNumber = 10;
const sumOfNumbers = firstNumber + secondNumber;
const differenceOfNumbers = firstNumber - secondNumber;
const divisionOfNumbers = firstNumber / secondNumber;
const multiplicationOfNumbers = firstNumber * secondNumber;
const remainderOnDivision = firstNumber % secondNumber;


console.log(`The sum of the numbers is ${sumOfNumbers}`);
console.log(`The sum of the numbers is ${differenceOfNumbers}`);
console.log(`The sum of the numbers is ${divisionOfNumbers}`);
console.log(`The sum of the numbers is ${multiplicationOfNumbers}`);
console.log(`The sum of the numbers is ${remainderOnDivision}`);

console.log(`${firstNumber += secondNumber}`);
console.log(`${firstNumber -= secondNumber}`);
console.log(`${++firstNumber}`);

//---------------------Comparison operators --------------------
const firstPrice = 55;
const nextPrice = 28;

console.log(firstNumber > secondNumber);
console.log(firstNumber < secondNumber);
console.log(firstNumber >= secondNumber);
console.log(firstNumber <= secondNumber);
console.log(firstNumber == secondNumber);
console.log(firstNumber === secondNumber);
console.log(firstNumber !== secondNumber);

//--------------------- Vote checker --------------------------
const candidateAge = Number(prompt("Please, enter your age here."));

if (candidateAge >= 18) {
    console.log("You are eligible to vote");
} else {
    console.log("You are underage and can not vote.");
}

//--------------------- Grade program --------------------------
const studentScore = Number(prompt("Your score please."));

if (studentScore >= 70) {
    console.log("Your grade is an 'A'.");
} else if (studentScore < 70 && studentScore >= 60) {
    console.log("Your grade is a 'B'");
} else if (studentScore < 60 && studentScore >= 50) {
    console.log("Your grade is a 'C'");
} else if (studentScore < 50 && studentScore >= 40) {
    console.log("Your grade is a 'D'");
} else if (studentScore < 40) {
    console.log("Your grade is an 'F'");
} else {
    console.log("Your did not enter any score.");
}

//--------------------- Logical operators --------------------
let userName = prompt("Enter your username here.");
let userPassword = prompt("Enter your password here.");

const actualUserName = "joseph";
const actualUserPassword = "Osemeka55";

if (userName === actualUserName && userPassword === actualUserPassword) {
    console.log("Your entry is valid and you are logged in.");
} else {
    console.log("Please, enter a valid or correct username and password.");
}

//--------------------- Day of the week ---------------------
const weekDay = "Sunday";

let today = prompt("Enter a day of the week.");

if (today === weekDay) {
    console.log("Today is Sunday.");
} else if (today !== weekDay) {
    console.log("Incorrect!");
} else if ("" == weekDay) {
    console.log("Please enter a valid day of the week.");
}


