const questions = [
    { question: "What is the capital of France?", answer: "paris" },
    { question: "What is 2 + 2?", answer: "4" },
    { question: "Who wrote 'Romeo and Juliet'?", answer: "shakespeare" }
];

let currentQuestionIndex = 0;

const questionElement = document.getElementById('question');
const answerElement = document.getElementById('answer');
const resultElement = document.getElementById('result');
const submitButton = document.querySelector('button');

questionElement.textContent = questions[currentQuestionIndex].question;

submitButton.onclick = function() {
    const userAnswer = answerElement.value.toLowerCase();

    if (userAnswer === questions[currentQuestionIndex].answer) {
        resultElement.textContent = "Correct!";
        resultElement.style.color = "green";
    } else {
        resultElement.textContent = "Wrong answer. Try again!";
        resultElement.style.color = "red";
    }

    // Move to the next question after 1.5 seconds
    setTimeout(() => {
        currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
        questionElement.textContent = questions[currentQuestionIndex].question;
        answerElement.value = '';  // Clear the input field
        resultElement.textContent = '';  // Clear the result
    }, 1500);
};
