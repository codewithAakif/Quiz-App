const questionsObject = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Elephant", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Giraffe", correct: false },
        ]
    },
    {
        question: "Which is the largest Ocean in the world?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
        ]
    },
    {
        question: "Which is the largest Desert in the world?",
        answers: [
            { text: "Antarctica Desert", correct: false },
            { text: "Atacama Desert", correct: false },
            { text: "Sahara Desert", correct: true },
            { text: "Arabian Desert", correct: false },
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false },
        ]
    },
    {
        question: "Which is the smallest continent?",
        answers: [
            { text: "Asia", correct: false },
            { text: "Australia", correct: true },
            { text: "Europe", correct: false },
            { text: "Antarctica", correct: false },
        ]
    },
    {
        question: "Who invented the telephone?",
        answers: [
            { text: "Alexander Graham Bell", correct: true },
            { text: "Thomas Edison", correct: false },
            { text: "Nikola Tesla", correct: false },
            { text: "Albert Einstein", correct: false },
        ]
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        answers: [
            { text: "Oxygen", correct: false },
            { text: "Nitrogen", correct: false },
            { text: "Carbon Dioxide", correct: true },
            { text: "Hydrogen", correct: false },
        ]
    },
    {
        question: "Which is the longest river in the world?",
        answers: [
            { text: "Amazon River", correct: false },
            { text: "Yangtze River", correct: false },
            { text: "Nile River", correct: true },
            { text: "Mississippi River", correct: false },
        ]
    },
    {
        question: "Which country is known as the Land of the Rising Sun?",
        answers: [
            { text: "China", correct: false },
            { text: "Japan", correct: true },
            { text: "Thailand", correct: false },
            { text: "South Korea", correct: false },
        ]
    },
    {
        question: "Which is the fastest land animal?",
        answers: [
            { text: "Lion", correct: false },
            { text: "Cheetah", correct: true },
            { text: "Horse", correct: false },
            { text: "Tiger", correct: false },
        ]
    }
];
    

const questionElement = document.getElementById("question")
const answerContainer = document.querySelector(".answer-buttons")
const nextBtn = document.getElementById("next-btn");

let currentindex = 0;
let score = 0;


function startquiz() {
    currentindex = 0;
    score = 0;
    // nextBtn.style.display="none";
    showquestion();
}

function showquestion() {
    resetstate();
    let currentquestion = questionsObject[currentindex];
    let questionNo = currentindex + 1;
    questionElement.innerHTML = questionNo + "." + currentquestion.question;
    currentquestion.answers.forEach(answer => {
        let button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerContainer.appendChild(button)
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectanswer);
    });
    nextBtn.innerHTML="Next";
}

function selectanswer(e) {
    let selectedBtn = e.target;
    let iscorrect = selectedBtn.dataset.correct === "true";
    if (iscorrect) {
        selectedBtn.classList.add("correct");
        score++;
    }
    else {
        selectedBtn.classList.add("incorrect")
    }

    Array.from(answerContainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct")
        }
        button.disabled = true;
    });
    nextBtn.style.display = "block";
}

function resetstate() {
    while (answerContainer.firstChild) {
        answerContainer.removeChild(answerContainer.firstChild);
    }
}

function handleNextBtn() {
    currentindex++;
    if (currentindex < questionsObject.length) {
        showquestion();
    }
    else {
        showscore();
        nextBtn.innerHTML="Attempt again"
    }
};

function showscore() {
    resetstate();
    questionElement.innerHTML = `Your score is ${score} out of ${questionsObject.length}`
}

nextBtn.addEventListener("click", () => {
    if (currentindex < questionsObject.length) {
        handleNextBtn();
    }
    else {
        startquiz();
    }
})

startquiz()

