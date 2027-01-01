const startBtn = document.getElementById("start-task1");
const logBox = document.getElementById("task1-log");

startBtn.addEventListener("click", () => {
  startBtn.disabled = true;
  logBox.innerHTML = "";
  let count = 0;

  const intervalId = setInterval(() => {
    count += 1;
    const message = `Повідомлення №${count}`;
    console.log(message);
    logBox.innerHTML += `<div>${message}</div>`;

    if (count === 5) {
      clearInterval(intervalId);
      const stopMessage = "Інтервал зупинено після 5 повідомлень.";
      console.log(stopMessage);
      logBox.innerHTML += `<div style="color: #4ade80;">${stopMessage}</div>`;
      startBtn.disabled = false;
    }
  }, 1000);
});
