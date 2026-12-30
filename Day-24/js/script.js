
//-------------------Selection and manipulation of element -----------
const heading = document.querySelector("h1");

heading.textContent = "Chemistry the mother of sciences";

heading.style.color="green";

//-------------------Working with classList property ----------------
heading.classList.add("highlight");

const button = document.querySelector("button");

button.addEventListener("click", function () {
    heading.classList.toggle("highlight");
    heading.classList.remove("highlight");
})

//-------------------Working with Attributes property ----------------
const image = document.querySelector('img');
image.setAttribute("href", "...");

//-------------------Creation of new element ------------------------
const list = document.querySelector("ul");

const item = document.createElement("li");
item.textContent="The Importance of Electrolysis";
item.style.color="red";
list.append(item);

//-------------------Event or mood changer ------------------------

button.addEventListener("click", function () {
    document.body.style.backgroundColor="skyblue";
})




