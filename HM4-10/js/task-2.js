const boxes = document.querySelectorAll(".box");
const colors = [
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#3b82f6",
];

setInterval(() => {
  boxes.forEach((box) => {
    const randomSize = Math.floor(Math.random() * 50) + 30; // від 30px до 80px
    const randomY = Math.floor(Math.random() * 40) - 20; // зсув по Y від -20px до +20px
    const randomRotate = Math.floor(Math.random() * 360);
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    box.style.width = `${randomSize}px`;
    box.style.height = `${randomSize}px`;
    box.style.backgroundColor = randomColor;
    box.style.transform = `translateY(${randomY}px) rotate(${randomRotate}deg)`;
    box.style.borderRadius = Math.random() > 0.5 ? "50%" : "8px";
  });
}, 800);
