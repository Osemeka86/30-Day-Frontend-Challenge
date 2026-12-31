
//--------------------- Selection of elements -----------------------
const counter = document.querySelector("h1")
const addButton = document.querySelector("#addButton");
const resetButton = document.querySelector("#resetButton");
const subtractButton = document.querySelector("#subtractButton");

//--------------------- Variable, events and functions --------------
let count = 0;

addButton.addEventListener("click", increaseCount);
resetButton.addEventListener("click", resetCount);
subtractButton.addEventListener("click", decreaseCount);

function increaseCount () {
    counter.textContent = count;
    count += 1;
}

function decreaseCount () {
    counter.textContent = count;
    count -= 1;
}

function resetCount () {
    counter.textContent = count;
    count = 0;
}

//--------------------- Working with input ------------------------
const nameInputs = document.querySelector("#name");
const displayName = document.querySelector(".displayName");

nameInputs.addEventListener("input", function () {
    displayName.innerHTML = `Hello ${nameInputs.value}!`;
})

//--------------------- Form manipulation ------------------------
const submitButton = document.querySelector("#submit");
const form = document.querySelector(".form");
const message = document.querySelector(".message");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    if (name === "" || !email.includes(`@`)) {
        message.textContent = "Please enter your name and valid email.";
        message.className = "error";
        message.style.color = "red";
    } else {
        message.textContent = `Thanks ${name}! You are signed up.`;
        message.className = "success";
        message.style.color = "green";
    }

    form.reset();
})

function reset () {
    form.value.display = "";
}

