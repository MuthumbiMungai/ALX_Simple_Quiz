function checkAnswer() {
    var correctAnswer = "4";

    var selectedOption = document.querySelector('input[name="quiz"]:checked');
    var feedback = document.getElementById("feedback");

    if (selectedOption) {
        var userAnswer = selectedOption.value;

        if (userAnswer === correctAnswer) {
            feedback.textContent = "Correct! Well done.";
        } else {
            feedback.textContent = "That's incorrect. Try again!";
        }
    } else {
        feedback.textContent = "Please select an answer before submitting.";
    }
}

var submitButton = document.getElementById("submit-answer");
submitButton.addEventListener("click", checkAnswer);