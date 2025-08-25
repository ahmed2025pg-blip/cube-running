const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 400;
canvas.height = 600;

let gameRunning = false;
let player, obstacles, score, bgX;

const bgImg = new Image();
bgImg.src = "assets/bg.png";

const playerImg = new Image();
playerImg.src = "assets/player.png";

const lavaImg = new Image();
lavaImg.src = "assets/lava.png";

// زرار البداية
document.getElementById("startBtn").onclick = () => {
  document.getElementById("menu").style.display = "none";
  canvas.style.display = "block";
  startGame();
};

function startGame() {
  gameRunning = true;
  player = { x: 50, y: 500, w: 50, h: 50, dy: 0, gravity: 0.6, jump: -10 };
  obstacles = [];
  score = 0;
  bgX = 0;
  requestAnimationFrame(update);
}

function update() {
  if (!gameRunning) return;

  // خلفية تتحرك
  bgX -= 2;
  if (bgX <= -canvas.width) bgX = 0;
  ctx.drawImage(bgImg, bgX, 0, canvas.width, canvas.height);
  ctx.drawImage(bgImg, bgX + canvas.width, 0, canvas.width, canvas.height);

  // اللاعب
  player.dy += player.gravity;
  player.y += player.dy;
  if (player.y + player.h > canvas.height) {
    player.y = canvas.height - player.h;
    player.dy = 0;
  }
  ctx.drawImage(playerImg, player.x, player.y, player.w, player.h);

  // العقبات
  if (Math.random() < 0.02) {
    obstacles.push({ x: canvas.width, y: 550, w: 50, h: 50 });
  }
  for (let o of obstacles) {
    o.x -= 5;
    ctx.drawImage(lavaImg, o.x, o.y, o.w, o.h);

    // تصادم
    if (
      player.x < o.x + o.w &&
      player.x + player.w > o.x &&
      player.y < o.y + o.h &&
      player.y + player.h > o.y
    ) {
      endGame();
      return;
    }
  }

  // درجة
  score++;
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Score: " + score, 10, 30);

  requestAnimationFrame(update);
}

function endGame() {
  gameRunning = false;
  canvas.style.display = "none";
  document.getElementById("gameOver").style.display = "block";
  document.getElementById("finalScore").innerText = "Your Score: " + score;
}

function restartGame() {
  document.getElementById("gameOver").style.display = "none";
  canvas.style.display = "block";
  startGame();
}

// قفز بالمسافة
document.addEventListener("keydown", e => {
  if (e.code === "Space" && player.dy === 0) {
    player.dy = player.jump;
  }
});
