const MIN = 1;
const MAX = 100;

const form = document.getElementById("form");
const input = document.getElementById("guess");
const hint = document.getElementById("hint");
const count = document.getElementById("count");
const range = document.getElementById("range");
const marks = document.getElementById("marks");
const restart = document.getElementById("restart");
const submitBtn = form.querySelector("button");

let secret, low, high, tries;

function pct(n) {
  return ((n - MIN) / (MAX - MIN)) * 100;
}

function updateRange() {
  range.style.left = pct(low) + "%";
  range.style.right = 100 - pct(high) + "%";
}

function addMark(n, won) {
  const m = document.createElement("div");
  m.className = "mark" + (won ? " win" : "");
  m.style.left = pct(n) + "%";
  marks.appendChild(m);
}

function newGame() {
  secret = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
  low = MIN;
  high = MAX;
  tries = 0;
  marks.innerHTML = "";
  hint.textContent = "I'm thinking of a number from 1 to 100.";
  count.textContent = "No guesses yet";
  input.value = "";
  input.disabled = false;
  submitBtn.disabled = false;
  restart.hidden = true;
  updateRange();
  input.focus();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const guess = Number(input.value);

  if (!Number.isInteger(guess) || guess < MIN || guess > MAX) {
    hint.textContent = `Enter a whole number from ${MIN} to ${MAX}.`;
    return;
  }

  tries++;
  count.textContent = tries === 1 ? "1 guess" : `${tries} guesses`;

  if (guess === secret) {
    addMark(guess, true);
    hint.textContent = `Got it: ${secret}.`;
    input.disabled = true;
    submitBtn.disabled = true;
    restart.hidden = false;
    restart.focus();
    return;
  }

  addMark(guess, false);
  if (guess < secret) {
    low = Math.max(low, guess);
    hint.textContent = `${guess} is too low.`;
  } else {
    high = Math.min(high, guess);
    hint.textContent = `${guess} is too high.`;
  }

  updateRange();
  input.value = "";
  input.focus();
});

restart.addEventListener("click", newGame);

newGame();
