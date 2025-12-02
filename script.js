// HOME TO QUIZ SCREEN
document.getElementById("start-btn").onclick = () => {
    document.getElementById("home").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");
};

// QUESTIONS
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Type Multi Language",
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks Text Mark List"
        ],
        answer: 1
    },
    {
        question: "Which language is used for styling?",
        options: ["Python", "CSS", "Java", "SQL"],
        answer: 1
    },
    {
        question: "JavaScript is mainly used for?",
        options: ["Database", "Design", "Logic", "Hardware"],
        answer: 2
    },
    {
        question: "Which tag creates a heading?",
        options: ["<label>", "<head>", "<h1>", "<p>"],
        answer: 2
    },
    {
        question: "CSS stands for?",
        options: [
            "Creative Style System",
            "Cascading Style Sheets",
            "Color Sheet System",
            "Compute Style Syntax"
        ],
        answer: 1
    }
];

let index = 0;
let score = 0;

// Elements
const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const count = document.getElementById("count");
const result = document.getElementById("result");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");

// Load Question
function loadQuestion() {
    let q = questions[index];
    questionText.innerText = q.question;

    optionsBox.innerHTML = "";
    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(btn, i);
        optionsBox.appendChild(btn);
    });

    count.innerText = `${index + 1} / ${questions.length}`;
    progressBar.style.width = `${(index / questions.length) * 100}%`;
}

// Check Answer
function checkAnswer(button, i) {
    [...optionsBox.children].forEach(b => b.disabled = true);

    if (i === questions[index].answer) {
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        optionsBox.children[questions[index].answer].classList.add("correct");
    }
}

nextBtn.onclick = () => {
    index++;
    if (index < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
};

// Show Result
function showResult() {
    result.classList.remove("hidden");
    scoreText.innerText = `${score} / ${questions.length}`;

    document.getElementById("question").classList.add("hidden");
    document.getElementById("options").classList.add("hidden");
    document.querySelector(".bottom").classList.add("hidden");

    progressBar.style.width = "100%";
}

// Restart quiz
function restartQuiz() {
    index = 0;
    score = 0;

    result.classList.add("hidden");
    document.getElementById("question").classList.remove("hidden");
    document.getElementById("options").classList.remove("hidden");
    document.querySelector(".bottom").classList.remove("hidden");

    loadQuestion();
}

// First Question Load
loadQuestion();
