const quizCard = document.getElementById('quizCard');
const questionContainer = document.getElementById('questionContainer');
const answerContainer = document.getElementById('answerContainer');
const score = document.getElementById('score');
const nextQuestion = document.getElementById('nextQuestion');
const showResults = document.getElementById('showResults');
const restartQuiz = document.getElementById('restartQuiz');


let randomQuestion = [];
let currentIndex = 0;
let currentScore = 0;

let quizQuestions = [
    {
        question: "What color is the sky?",
        answers: [
            { text: "red", correct: false },
            { text: "orange", correct: false },
            { text: "blue", correct: true },
            { text: "green", correct: false }
        ]
    },
    {
        question: "What is 2 + 2?",
        answers: [
            { text: "2", correct: false },
            { text: "3", correct: false },
            { text: "4", correct: true },
            { text: "5", correct: false }
        ]
    },
    {
        question: "How many hours are in a day?",
        answers: [
            { text: "8", correct: false },
            { text: "12", correct: false },
            { text: "24", correct: true },
            { text: "16", correct: false }
        ]
    },
    {
        question: "What sound does a dog make?",
        answers: [
            { text: "meow", correct: false },
            { text: "moo", correct: false },
            { text: "woof", correct: true },
            { text: "hoot", correct: false }
        ]
    }
];

initQuiz();

function initQuiz() {
    // shuffling questions
    randomQuestion = quizQuestions.slice();
    shuffle(randomQuestion);

    currentIndex = 0;
    currentScore = 0;
    updateScoreDisplay();

    // making buttons visible
    nextQuestion.classList.add('hide');
    showResults.classList.add('hide');
    restartQuiz.classList.add('hide');

    createQuizCard(randomQuestion[currentIndex]);
}

// event listeners
nextQuestion.addEventListener('click', () => {
    nextQuestion.classList.add('hide');  // hide until next answer chosen
    currentIndex++;
    setNextQuestion();
});

restartQuiz.addEventListener('click', () => {
    initQuiz();
});

showResults.addEventListener('click', () => {
    quizResults();
});

function createQuizCard(question) {
    // clear previous answers
    answerContainer.innerHTML = '';
    questionContainer.innerText = question.question;

    // shuffle answers each time
    const answersCopy = question.answers.slice();
    shuffle(answersCopy);
    //render answers
    answersCopy.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) button.dataset.correct = true;

    button.addEventListener('click', () => {
        // lock all buttons and mark correct one
        [...answerContainer.children].forEach(b => {
            b.disabled = true;
            if (b.dataset.correct === 'true') b.classList.add('correct');
        });

        // update score if correct
        if (button.dataset.correct === 'true') {
            calculateScore(1);
        } 

        // show Next button
        nextQuestion.classList.remove('hide');
    });

    answerContainer.appendChild(button);
    });
}

function setNextQuestion() {
    if (currentIndex >= randomQuestion.length) {
        quizResults();
        return;
    }
    createQuizCard(randomQuestion[currentIndex]);
}

// show quiz results
function quizResults() {
    questionContainer.innerText = `You scored ${currentScore} / ${randomQuestion.length}`;
    answerContainer.innerHTML = '';

    nextQuestion.classList.add('hide');
    showResults.classList.add('hide');   // hide this once results shown
    restartQuiz.classList.remove('hide'); // allow restart
}

function calculateScore(i) {
    currentScore += i;
    updateScoreDisplay();
}

function updateScoreDisplay() {
    if (score) score.innerText = currentScore;
}

// shuffle loop
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}
