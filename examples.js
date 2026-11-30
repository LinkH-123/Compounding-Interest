// Compare the student's answer with the answer for this question.
function checkAnswer(event, correctAnswer) {
    event.preventDefault();

    var answerInput = document.getElementById("answer-input");
    var feedback = document.getElementById("answer-feedback");
    var answer = Number(answerInput.value);

    if (answer.toFixed(2) === correctAnswer.toFixed(2)) {
        feedback.textContent = "Correct! Your answer is $" + correctAnswer.toFixed(2) + ".";
        feedback.className = "answer-feedback correct";
        answerInput.removeAttribute("aria-invalid");
    } else {
        feedback.textContent = "Not quite. Try again, or open the worked solution below.";
        feedback.className = "answer-feedback incorrect";
        answerInput.setAttribute("aria-invalid", "true");
    }
}

// Remove the old feedback when the student changes the answer.
function clearFeedback() {
    var answerInput = document.getElementById("answer-input");
    var feedback = document.getElementById("answer-feedback");

    feedback.textContent = "";
    feedback.className = "answer-feedback";
    answerInput.removeAttribute("aria-invalid");
}
