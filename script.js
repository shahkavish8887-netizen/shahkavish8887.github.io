const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const timerText = document.getElementById("timer");
const celebration = document.getElementById("celebration");

/* No button behavior */
noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", () => {
  if (navigator.vibrate) navigator.vibrate(200);
  window.location.href = "nope.html";
});

function moveNo() {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 300 - 150;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  if (navigator.vibrate) navigator.vibrate(100);
}

/* Countdown forcing YES */
let time = 10;
const countdown = setInterval(() => {
  time--;
  timerText.textContent = `Time left: ${time} ⏳`;
  if (time === 0) {
    yesBtn.click();
    clearInterval(countdown);
  }
}, 1000);

/* YES click */
yesBtn.addEventListener("click", () => {
  document.querySelector(".buttons").style.display = "none";
  timerText.style.display = "none";
  celebration.classList.remove("hidden");
  startConfetti();
});

/* Confetti */
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function startConfetti() {
  const pieces = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2,
    d: Math.random() * 10
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "pink";
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      p.y += Math.cos(p.d) + 1;
      if (p.y > canvas.height) p.y = 0;
    });
  }
  setInterval(draw, 20);
}
