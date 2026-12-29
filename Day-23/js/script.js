
//-----------------------Function practice -------------------------
function greeting () {
    console.log("I am Joseph Udele, a dedicated individual.");
    console.log("I have a very good friend called Favour.");
}

greeting();

//-----------------------Function practice with return --------------

function greetings (name ="person") {
    return "Good evening" + name;
}

console.log(greetings(" Joseph."));
console.log(greetings(" Sara."));

//-----------------------Function practice with variables ----------
function add (a, b) {
    return (a + b);
}

const sum = add(8, 7);
console.log(sum);

//-----------------------Discount calculator ---------------------
function calculateDiscount (price, percent) {
    return price - (price * percent)/100;
}

console.log(`Your bill is #${calculateDiscount(5000, 10)}.`);


function calculateDiscounts (price, percent) {
    return (price * percent)/100;
}

const purchase = 90000;

if (purchase >= 5000) {
    console.log(`Based on the current system, your bill is #${purchase - calculateDiscounts(7000, 10)}`);
} else {
    console.log(purchase);
}

calculateDiscounts ();

//-----------------------Function with boolean ---------------------
function isAnAdult (age) {
    return age >= 18;
}

const candidateAge = 17;

if (isAnAdult(candidateAge)) {
    console.log("True");
} else {
    console.log("False");
}

isAnAdult();

//-----------------------Arrow functions practice -----------------
const adds = (a, b) => a + b;
console.log(adds (5, 6));

//-----------------------Default functions practice -----------------
function greet (name = "friends") {
    console.log(greet(name));
}

greet();


