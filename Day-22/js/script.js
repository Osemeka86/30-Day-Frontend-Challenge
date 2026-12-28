
//------------------------Creation of an Array -----------------------
const hobbies = ["singing", "coding", "jobbing", "painting", "drawing"];

//------------------------Print the first item and array length ------
console.log(hobbies[0]);

console.log(hobbies.length);

//------------------------Using the push and pop methods -------------
const newHobbies = hobbies.push("writing");
console.log(newHobbies);


console.log(hobbies.pop());


hobbies[3] = "driving";
console.log(hobbies);
//------------------------Using the for loop method -----------------
for (let numbers = 0; numbers < 10; numbers++) {
    console.log(numbers);
}

//------------------------Using loop to setup a timestable ---------
const firstNumber = 5;

for (let i = 1; i <= 12; i++) {
    const solution = firstNumber * i;
    console.log(`${firstNumber} x ${i} = ${solution}`);
}

//------------------------Printing prop with for ...of loop --------
for (const hobby of hobbies) {
    console.log(hobby + " is an interesting activity.");
}

//------------------------Working with while loop ------------------
let i = 5;

while (i > 0) {
    console.log(i);
    console.log("Go!");
    i--;
}

//------------------------Advance looping practice ----------------
const numberArray = [3, 5, 7, 5, 10, 20];
let total = 0;

for (const n of numberArray) {
    console.log(n);
    
    total += n;
}

console.log(total);

//------------------------Advance loop practice with for loop------
const numbers = [5, 7, 8, 80];
let sumOfNumbers = 0;

for (let num = 0; num < numbers.length; num++) {
    sumOfNumbers += numbers[num];
}

console.log(sumOfNumbers);
