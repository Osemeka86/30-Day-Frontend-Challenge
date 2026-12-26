//------------Console Practice ---------------------------------
console.log("Hello. JavaScript!");

//------------Variable Practice --------------------------------
const name = "Joseph";
let age = 40;

//------------Declaration of Variables -------------------------
const carName = "Benz";
const purchaseYear = 2025;
const isItNew = true;

//------------Checking the Data type of Variables --------------
console.log(typeof carName);
console.log(typeof purchaseYear);
console.log(typeof true);

//------------Joining of Variables ------------------------------
console.log(`The name of the car is ${carName}.`);

//------------Birth Year calculation ----------------------------
const currentYear = 2026;
let myAge = 40;
const birthYear = currentYear - myAge;

console.log(`My birth year is certainly ${birthYear}.`);
//------------Future year calculation ----------------------------
const ageInFiveYear = myAge + 5;

console.log(`In five years time, I will be ${ageInFiveYear}years.`);

//------------Further calculation ------------------------------
const oneYearInDays = 365;
const oneYearInHours = oneYearInDays * 24;
const oneYearInMinutes = oneYearInHours * 60;

const yearSpentInMinutes = oneYearInMinutes * 40;
console.log(`The time I have spent on earth from the cradle is ${yearSpentInMinutes}minutes.`);

//------------Sharing of items --------------------------------
const totalOranges = 120;
let numberOfBoys = 19;
let shareOfEachBoy = Math.floor(totalOranges / numberOfBoys);
console.log(shareOfEachBoy+"oranges.");

//------------Amount of items left------------------------------

const orangesLeft = totalOranges % numberOfBoys;
console.log(`The number of oranges left is/are ${orangesLeft}oranges.`)


