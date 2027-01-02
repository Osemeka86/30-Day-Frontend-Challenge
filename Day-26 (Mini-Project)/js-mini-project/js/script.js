//---------------------Page management -------------------
window.addEventListener("DOMContentLoaded", () => {
    if (document.body.id === "indexPage") {
        indexPage ();
    }
    if (document.body.id === "questPage") {
        questPage ();
    }
});

//---------------------Index page dynamics (interaction) starts ------
//.....................Declaration of variables.......................
function indexPage () {
const form = document.querySelector("form");
const takeQuizButton = document.querySelector("#takeQuiz");
const message = document.querySelector(".message");
const container = document.querySelector(".container");
const year = document.querySelector(".year");

//.....................Event listener for form input...................

form.addEventListener("input", () => {

    const name = form.elements["name"].value;
    const interest = form.elements["interest"].value;

    if (name.trim() !== "" && interest.trim() !== "") {
        message.textContent = `Hello ${name}, your interest is ${interest}. Click the button below to take a quiz.`;
        message.style.color = "green";
        container.style.height = "39.9rem";
        takeQuizButton.disabled = false;
    } 
    
    else {
        message.textContent = "Please fill the required fields.";
        message.style.color = "red";
        container.style.height = "37.5rem";
        takeQuizButton.disabled = true;
        takeQuiz ();
    }
//.....................Function to take quiz........................    
    function takeQuiz () {
        takeQuizButton.addEventListener("click", () => {
            window.location.href = "./quest.html";
        })
    }
});

year.textContent = new Date().getFullYear();

}
//---------------------Index page dynamics (interaction) ends --------

//---------------------Declaration of question data -------------------
function questPage () {
const questions = [
    {
        question: "1. The reason for the stage a matter exist in in nature is",
        options: ["change in temperature", "change in kinetic energy of particles", "collision of particles", "cohesive forces between particles"],
        answer: "cohesive forces between particles"
    },

    {
        question: "2. What is the percentage by mass of oxygen in aluminiumsulphatedehydrate?",
        options: ["14.29%", "25.39%", "50.79%", "59.25%"],
        answer: "59.25%"
    },

    {
        question: "3. Which of the following statements applies during the electrolysis of sodiumhyoxide solution using platinum electrodes?",
        options: ["Sodium ions are discharged at the cathode", "Hydrogen ions are discharged at the cathode", "The concentration of sodiumhydroxide decrease at both electrode compartments", "The concetration of sodiumhydroxide increase at the cathode only"],
        answer: "Hydrogen ions are discharged at the cathode"
    },

    {
        question: "4. Which quantum number divides shells into orbitals?",
        options: ["Principal", "Azimuthal", "Magnetic", "Spin"],
        answer: "Azimuthal"
    },

    {
        question: "5. Which of the following is a form of calciumcarbonate? I. Limestone II. Marble III. Chalk IV. Egg-shells",
        options: ["I only", "I, II and IV only", "I and II only", "I, II, III and IV"],
        answer: "I, II, III and IV"
    },

    {
        question: "6. The oxidation of ammonia in excess air produces?",
        options: ["Nitrogen(II)oxide", "Nitrogen(I)oxide", "Nitrogen(IV)oxide", "Dinitrogen(IV)oxide"],
        answer: "Nitrogen(II)oxide"
    }
]

//---------------------Question page dynamics (interaction) starts ---
//.....................Declaration of variables.......................
const displayContainer = document.querySelector(".displayContainer");
const questionContainer = document.querySelector(".questionContainer");
const nextButton = document.querySelector(".nextButton");
const prevButton = document.querySelector(".prevButton");
const submitButton = document.querySelector(".submitButton");
const questionDiv = document.querySelector(".questionDiv");
const options = document.querySelectorAll(".option");
const footer = document.querySelector(".footer");
const year = document.querySelector("#year");

//.....................Function to display questions...............
let currentQuestionIndex = 0;

function displayQuestion () {
    const currentQuestion = questions[currentQuestionIndex];
    questionDiv.textContent = currentQuestion.question;
        options.forEach ((option, index) => {
        option.textContent = currentQuestion.options[index];
    });

    if (currentQuestionIndex === 0) {
        prevButton.style.display = "none";
    } else {
        prevButton.style.display = "inline-block";
    }

    if (currentQuestionIndex === questions.length - 1) {
        nextButton.style.display = "none";
    } else {
       nextButton.style.display = "inline-block";
    }
}

displayQuestion();
//.....................Selection of an option ......................
options.forEach(optionSelected => {
    optionSelected.addEventListener("click", () => {
        resetOptions ();
        optionSelected.classList.add("optionSelection");
    })
})

//.....................Function to display result...................
let score = 0;

function answers (selectedOption) {
    const currentQuestion = questions[currentQuestionIndex];
    if (currentQuestion && selectedOption === currentQuestion.answer) {
        score++;
    }
}

//.....................Function to reset options..................
function resetOptions () {
    options.forEach(option => {
        option.classList.remove("optionSelection");
    });

}

//.....................Function to display next question...........

function nextQuestion () {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        resetOptions ();
    } else if (currentQuestionIndex === questions.length) {
       const nextBtn =  nextButton;
        nextBtn.style.display = "none";
    }
}

//.....................Function to display previous question.......

function previousQuestion () {
    currentQuestionIndex--;
    if (currentQuestionIndex < questions.length && currentQuestionIndex >= 0) {
        displayQuestion();
        resetOptions ();
    } 
}

//.....................Function to display show result.............
function showResult () {
    questionContainer.style.display = "none";
    displayContainer.style.justifyContent = "center";
    displayContainer.style.height = "25px";
    displayContainer.innerHTML = `<h2>Your score is ${score} out of ${questions.length}</h2>`;

   
}    
//.....................Event Listeners for buttons................
nextButton.addEventListener("click", () => {
    const selectedText = document.querySelector(".optionSelection")?.textContent.trim()?? null;
    
    if (selectedText !== null) {
        answers(selectedText);
    }
            
    nextQuestion();
    restoreSelectionForQuestion?.(currentQuestionIndex);

})

prevButton.addEventListener("click", () => {
    const selectedText = document.querySelector(".optionSelection")?.textContent.trim()?? null;
    
    if (selectedText !== null) {
        answers(selectedText);
    }
            
    previousQuestion();
    restoreSelectionForQuestion?.(currentQuestionIndex);
})

submitButton.addEventListener("click", () => {
    const selectedText = document.querySelector(".optionSelection")?.textContent.trim()?? null;
    answers(selectedText);

    showResult();

    const newButton = document.createElement("button");
    newButton.textContent = "Take Quiz Again";
    newButton.style.marginTop = "10rem";
    newButton.style.width = "100%";
    newButton.classList.add("takeQuizAgain");
    displayContainer.appendChild(newButton);
    newButton.addEventListener("click", () => {
        window.location.href = "./index.html";
    });

    displayContainer.style.placeItems = "center";

    footer.style.marginTop = "20rem";
      
    submitButton.disabled = true;

})

year.textContent = new Date().getFullYear();

}   