// Football Quiz Questions

const questions = [
    {
        question: "Which country won the 2022 FIFA World Cup?",
        options: ["France", "Argentina", "Brazil", "Germany"],
        correctAnswer: 1
    },
    {
        question: "Which country has won the most FIFA World Cups?",
        options: ["Germany", "Italy", "Brazil", "Argentina"],
        correctAnswer: 2
    },
    {
        question: "Which country does Cristiano Ronaldo represent?",
        options: ["Spain", "Portugal", "Brazil", "France"],
        correctAnswer: 1
    },
    {
        question: "Which country hosted the first FIFA World Cup?",
        options: ["Brazil", "Italy", "Uruguay", "England"],
        correctAnswer: 2
    },
    {
        question: "How many players does one football team have on the pitch?",
        options: ["9", "10", "11", "12"],
        correctAnswer: 2
    }
];

// Quiz Variables

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Selecting HTML Elements

const questionElement = document.querySelector("#question");
const questionNumber = document.querySelector("#question-number");
const scoreElement = document.querySelector("#score");
const answerOptions = document.querySelector("#answer-options");
const quizForm = document.querySelector("#quiz-form");
const feedback = document.querySelector("#feedback");
const progress = document.querySelector("#progress");

const submitButton = document.querySelector("#submit-button");
const nextButton = document.querySelector("#next-button");
const resultElement = document.querySelector("#result");
const restartButton = document.querySelector("#restart-button");

// Display a Question

function displayQuestion() {
    const currentQuestion = getQuestions[currentQuestionIndex];

    questionElement.textContent = currentQuestion.question;

    questionNumber.textContent =
        "Question " + (currentQuestionIndex + 1) + " of " + questions.length;

    scoreElement.textContent = "Score: " + score;

    answerOptions.innerHTML = "";

    selectedAnswer = null;
    feedback.textContent = "";
    feedback.className = "";

    submitButton.disabled = false;
    nextButton.hidden = true;

    // Create Answer Buttons

    for (let i = 0; i < currentQuestion.options.length; i++) {
        const answerButton = document.createElement("button");

        answerButton.type = "button";
        answerButton.className = "answer-option";
        answerButton.textContent = currentQuestion.options[i];

        answerButton.addEventListener("click", function() {
            selectedAnswer = i;

            const allOptions =
                answerOptions.querySelectorAll(".answer-option");

            allOptions.forEach(function(option) {
                option.classList.remove("selected");
            });

            answerButton.classList.add("selected");
        });

        answerOptions.appendChild(answerButton);
    }

    // Update Progress Bar

    progress.style.width =
        (currentQuestionIndex / questions.length) * 100 + "%";
}

// Check the Selected Answer

function checkAnswer(event) {
    event.preventDefault();

    if (selectedAnswer === null) {
        feedback.textContent = "Please select an answer first.";
        feedback.className = "error";
        return;
    }

    const correctAnswer = questions[currentQuestionIndex].correctAnswer;

    if (selectedAnswer === correctAnswer) {
        score++;

        feedback.textContent = "Correct! Well done!";
        feedback.className = "success";
    } else {
        feedback.textContent = "Incorrect! Try the next question.";
        feedback.className = "error";
    }

    scoreElement.textContent = "Score: " + score;

    submitButton.disabled = true;
    nextButton.hidden = false;
}

// Listen for Form Submission

quizForm.addEventListener("submit", checkAnswer);

// Get a Question by Its Position

function getQuestion(index) {
    return questions[index];
}

// Calculate the Final Result

function calculateResult(finalScore) {
    if (finalScore === 5) {
        return "Outstanding! You are a football expert!";
    } else if (finalScore >= 3) {
        return "Great job! You know your football.";
    } else {
        return "Keep practising! You can do better.";
    }
}

// Move to the Next Question

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// Listen for Next Button Click

nextButton.addEventListener("click", nextQuestion);
