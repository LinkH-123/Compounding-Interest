// Compare the student's answer with the answer for this question.
function checkAnswer(event, correctAnswer) {
    // Stop the form from reloading the page when it is submitted.
    event.preventDefault();

    // Find the answer box using its HTML id.
    var answerInput = document.getElementById("answer-input");
    // Find the paragraph where the message will appear.
    var feedback = document.getElementById("answer-feedback");
    // Turn the text typed into the box into a number.
    var answer = Number(answerInput.value);

    // Compare both amounts with two decimal places, like dollars and cents.
    if (answer.toFixed(2) === correctAnswer.toFixed(2)) {
        // Write a success message with the correct amount.
        feedback.textContent = "Correct! Your answer is $" + correctAnswer.toFixed(2) + ".";
        feedback.className = "answer-feedback correct";
        // Remove the invalid-answer flag used by screen readers.
        answerInput.removeAttribute("aria-invalid");
    } else {
        // Encourage another try without revealing the answer.
        feedback.textContent = "Not quite. Try again, or open the worked solution below.";
        feedback.className = "answer-feedback incorrect";
        // Let screen readers know this answer needs to be changed.
        answerInput.setAttribute("aria-invalid", "true");
    }
}

// Remove the old feedback when the student changes the answer.
function clearFeedback() {
    var answerInput = document.getElementById("answer-input");
    var feedback = document.getElementById("answer-feedback");

    feedback.textContent = "";
    // Return to the normal feedback style.
    feedback.className = "answer-feedback";
    answerInput.removeAttribute("aria-invalid");
}
