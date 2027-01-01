const secondsInput = document.getElementById("seconds-input");
const startTimerBtn = document.getElementById("start-custom-timer");
const output = document.getElementById("task4-output");

let timeoutId = null;

startTimerBtn.addEventListener("click", () => {
  const seconds = Number(secondsInput.value);

  if (!seconds || seconds <= 0) {
    output.textContent =
      "Будь ласка, введіть коректну кількість секунд (більше 0).";
    output.style.color = "#ef4444";
    return;
  }


  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  output.style.color = "#2563eb";
  output.textContent = `Таймер встановлено на ${seconds} сек. Очікуйте...`;

  timeoutId = setTimeout(() => {
    const message = `Час вийшов! Минуло ${seconds} сек.`;
    output.style.color = "#16a34a";
    output.textContent = message;
    alert(message);
  }, seconds * 1000);
});
