const startGameBtn = document.getElementById("start-game-btn");
const gameArea = document.getElementById("game-area");
const target = document.getElementById("target");
const timeDisplay = document.getElementById("game-time");
const scoreDisplay = document.getElementById("game-score");
const clicksDisplay = document.getElementById("game-clicks");

let score = 0;
let totalClicks = 0;
let timeLeft = 10;
let isPlaying = false;
let gameTimerId = null;
let moveTargetId = null;

function moveTargetRandomly() {
  const maxX = gameArea.clientWidth - target.offsetWidth;
  const maxY = gameArea.clientHeight - target.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  target.style.left = `${randomX}px`;
  target.style.top = `${randomY}px`;
}

// Відслідковування всіх натисків гравця в межах ігрового поля
gameArea.addEventListener("click", (event) => {
  if (!isPlaying) return;

  totalClicks += 1;
  clicksDisplay.textContent = totalClicks;

  if (event.target === target) {
    score += 1;
    scoreDisplay.textContent = score;
    moveTargetRandomly();
  }
});

startGameBtn.addEventListener("click", () => {
  score = 0;
  totalClicks = 0;
  timeLeft = 10;
  isPlaying = true;

  scoreDisplay.textContent = score;
  clicksDisplay.textContent = totalClicks;
  timeDisplay.textContent = timeLeft;

  startGameBtn.disabled = true;
  target.classList.remove("hidden");
  moveTargetRandomly();

  // Переміщення цілі кожні 900 мс, якщо гравець не встиг натиснути
  moveTargetId = setInterval(moveTargetRandomly, 900);

  // Зворотний відлік часу гри
  gameTimerId = setInterval(() => {
    timeLeft -= 1;
    timeDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(gameTimerId);
      clearInterval(moveTargetId);
      isPlaying = false;
      target.classList.add("hidden");
      startGameBtn.disabled = false;
      alert(`Гру завершено! Очки: ${score} | Всього натисків: ${totalClicks}`);
    }
  }, 1000);
});
