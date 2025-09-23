let randomNumber;
let maxRange = 10;

setLevel();

function setLevel() {
    const level = document.getElementById("level").value;
    if (level === "easy") {
        maxRange = 10;
    } else if (level === "medium") {
        maxRange = 50;
    } else {
        maxRange = 100;
    }
    resetGame();
}

function resetGame() {
    randomNumber = Math.floor(Math.random() * maxRange) + 1;
    document.getElementById("result").innerText = `✨ New game started! Guess between 1 and ${maxRange}`;
    document.getElementById("guess").value = "";
}

function checkGuess() {
  const userGuess = parseInt(document.getElementById("guess").value);
  const resultEl = document.getElementById("result");

  // reset classes
  resultEl.className = "result";

  if (!userGuess || userGuess < 1 || userGuess > maxRange) {
    resultEl.innerText = `⚠️ Enter a number between 1 and ${maxRange}`;
    addShake(resultEl, "warning");
    return;
  }

  if (userGuess === randomNumber) {
    resultEl.innerText = `🎉 Correct! The number was ${randomNumber}`;
    addShake(resultEl, "correct");
  } else if (userGuess < randomNumber) {
    resultEl.innerText = "📉 Too low! Try again.";
    addShake(resultEl, "low");
  } else {
    resultEl.innerText = "📈 Too high! Try again.";
    addShake(resultEl, "high");
  }
}

function addShake(element, statusClass) {
  element.classList.remove("flash", "warning", "correct", "low", "high");

  void element.offsetWidth;

  element.classList.add(statusClass, "flash");
}

