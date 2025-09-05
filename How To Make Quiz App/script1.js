const questions = [
    {
        question: "Which is largest animal in the world ?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Giraffe", correct: false },
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Venus", correct: false },
            { text: "Jupiter", correct: false },
        ]
    },
    {
        question: "Who wrote the play Romeo and Juliet?",
        answers: [
            { text: "Charles Dickens", correct: false },
            { text: "William Shakespeare", correct: true },
            { text: "Mark Twain", correct: false },
            { text: "Jane Austen", correct: false },
        ]
    },
    {
        question: "What gas do plants absorb from the atmosphere?",
        answers: [
            { text: "Oxygen", correct: false },
            { text: "Nitrogen", correct: false },
            { text: "Carbon Dioxide", correct: true },
            { text: "Hydrogen", correct: false },
        ]
    },
    {
        question: "What is the largest type of star in the universe?",
        answers: [
            { text: "White Dwarf", correct: false },
            { text: "Red Giant", correct: false },
            { text: "Neutron Star", correct: false },
            { text: "Supergiant", correct: true },
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        //Creates a <button> HTML Element
        button.innerHTML = answer.text;
        button.classList.add("btn");
        //classList is used to add, remove, or toggle CSS classes on an HTML Element 
        answerButtons.appendChild(button);
        //appendChild() is used to add a new HTML element as the last child of parent element.here button element as the last child of parent element(i.e.div called answer-buttons ) is append append means add at last 
    });
}
function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
    //answerButtons.firstChild refers to the first child element(like a <button>) inside the container
    //removeChild() removes it.
    //The while loop keeps doing this until there are no more children left.
}
startQuiz();