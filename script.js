function answerYes() {
  document.getElementById("response").innerText =
    "Yay! I'm so happy you're okay! 🥰💖";
}

function answerNo() {
  // Redirect to next page with another question
  window.location.href = "nextQuestion.html";
}
