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
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
            //dataset is a special object in DOM that lets you add data attributes to an element
            //This line is using the dataset property in js to store custom data in the button
            //button.dataset.correct = true; HTML Output:<button data sets to true> PURPOSE:Mark this button as the correct one.
        }
        button.addEventListener("click",selectAnswer);
    });
}
function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    //e is the event object passed to the selectAnswer() function when a button is clicked
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    //this only changes the one button that the user clicked
    if(isCorrect){
        selectedBtn.classList.add("correct");
        //Add the class name correct
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
        //else it will set the class name incorrect
    }
    //disabling the click after one click
//and automatically green the button which is correct if we clicked the wrong button
    Array.from(answerButtons.children).forEach(button =>{
        //children here gives you a live collection(an HTML Collection) of all the child elements inside the #answer-button div 
        if(button.dataset.correct ==="true"){
            button.classList.add("correct");
            //Add the class name correct 
        }
        button.disabled = true;
    });
    //next button is displayed
    nextButton.style.display  = "block";
}
function showScore(){
    resetState();
    questionElement.innerHTML=`You scored ${score} out of ${questions.length}!` 
    nextButton.innerHTML = "Play Again";
    nextButton.style.display ="block";


}
//Let's make Next Button Working
function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        //Restart the quiz if Play Again is cliked
        showScore();
    }
}

nextButton.addEventListener("click",()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});
startQuiz();