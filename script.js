const WINNING_SCORE = 10;

const emojis = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

let userScore = 0;
let computerScore = 0;

// Elements
const userScoreEl = document.getElementById("userScore");
const computerScoreEl = document.getElementById("computerScore");
const userChoiceEmojiEl = document.getElementById("userChoiceEmoji");
const computerChoiceEmojiEl = document.getElementById("computerChoiceEmoji");
const resultBoxEl = document.getElementById("resultBox");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("resetBtn");

const overlayEl = document.getElementById("overlay");
const popupEmojiEl = document.getElementById("popupEmoji");
const popupTitleEl = document.getElementById("popupTitle");
const popupMessageEl = document.getElementById("popupMessage");
const popupScoreEl = document.getElementById("popupScore");
const playAgainBtn = document.getElementById("playAgainBtn");

// Button Events
choiceButtons.forEach(btn => {
  btn.onclick = () => playRound(btn.dataset.choice);
});

resetBtn.onclick = resetGame;
playAgainBtn.onclick = resetGame;

// Random choice
const getComputerChoice = () => {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
};

// Result logic
const getResult = (user, comp) => {
  if (user === comp) return "draw";
  if (
    (user === "rock" && comp === "scissors") ||
    (user === "scissors" && comp === "paper") ||
    (user === "paper" && comp === "rock")
  ) return "win";
  return "lose";
};

// Play round
function playRound(userChoice) {
  const compChoice = getComputerChoice();
  const result = getResult(userChoice, compChoice);

  userChoiceEmojiEl.textContent = emojis[userChoice];
  computerChoiceEmojiEl.textContent = emojis[compChoice];

  userChoiceEmojiEl.classList.remove("winner-glow");
  computerChoiceEmojiEl.classList.remove("winner-glow");

  if (result === "win") {
    userScore++;
    resultBoxEl.textContent = "You Win! 🎉";
    userChoiceEmojiEl.classList.add("winner-glow");
  } else if (result === "lose") {
    computerScore++;
    resultBoxEl.textContent = "You Lose! 😢";
    computerChoiceEmojiEl.classList.add("winner-glow");
  } else {
    resultBoxEl.textContent = "It's a Draw! 🤝";
  }

  resultBoxEl.className = result;

  userScoreEl.textContent = userScore;
  computerScoreEl.textContent = computerScore;

  checkMatchEnd();
}

// Match end
function checkMatchEnd() {
  if (userScore < WINNING_SCORE && computerScore < WINNING_SCORE) return;

  const userWon = userScore >= WINNING_SCORE;

  choiceButtons.forEach(btn => btn.disabled = true);

  popupEmojiEl.textContent = userWon ? "🏆" : "🤖";
  popupTitleEl.textContent = userWon ? "Congratulations!" : "Computer Wins the Game!";
  popupMessageEl.textContent = userWon
    ? "You are the Final Winner 🎉"
    : "Better luck next time 😄";

  popupScoreEl.textContent = `${userScore} - ${computerScore}`;

  overlayEl.classList.add("show");
}

// Reset
function resetGame() {
  userScore = computerScore = 0;

  userScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;

  userChoiceEmojiEl.textContent = "❔";
  computerChoiceEmojiEl.textContent = "❔";

  userChoiceEmojiEl.classList.remove("winner-glow");
  computerChoiceEmojiEl.classList.remove("winner-glow");

  resultBoxEl.textContent = "Make your move!";
  resultBoxEl.className = "";

  choiceButtons.forEach(btn => btn.disabled = false);

  overlayEl.classList.remove("show");
}