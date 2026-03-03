const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let keys = { pressed: false };
let time = 0;
let section = 0;
let speed = 3;

const wave = {
  x: 200,
  y: canvas.height / 2,
  size: 6,
  velocity: 0,
};

const particles = [];

function createParticle(x, y) {
  particles.push({
    x,
    y,
    alpha: 1,
    size: Math.random() * 3 + 2,
  });
}

function updateSpeed() {
  const t = time / 60;

  if (t < 8) speed = 3;
  else if (t < 16) speed = 4;
  else if (t < 24) speed = 3;
  else speed = 4;
}

function getCorridorHeight() {
  if (speed === 3) return 150;
  return 90;
}

function drawGlowLine(y) {
  ctx.strokeStyle = "rgba(255,0,200,0.4)";
  ctx.lineWidth = 4;
  ctx.shadowBlur = 20;
  ctx.shadowColor = "#ff00cc";
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(canvas.width, y);
  ctx.stroke();
  ctx.shadowBlur = 0;
}

function drawSaws() {
  ctx.fillStyle = "rgba(255,0,200,0.2)";
  for (let i = 0; i < 5; i++) {
    let x = (i * 400 - (time * speed) % 400);
    let y = canvas.height / 2;
    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI * 2);
    ctx.fill();
  }
}

function update() {
  requestAnimationFrame(update);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  time++;
  updateSpeed();

  const corridor = getCorridorHeight();
  const center = canvas.height / 2;

  // Wave movement
  if (keys.pressed) {
    wave.velocity = -speed * 2;
  } else {
    wave.velocity = speed * 2;
  }

  wave.y += wave.velocity;

  // Corridor bounds
  const top = center - corridor / 2;
  const bottom = center + corridor / 2;

  if (wave.y < top || wave.y > bottom) {
    wave.y = canvas.height / 2;
    time = 0;
  }

  // Pulse effect
  const pulse = Math.sin(time * 0.1) * 0.3 + 0.7;
  canvas.style.filter = `brightness(${pulse})`;

  // Draw corridor
  drawGlowLine(top);
  drawGlowLine(bottom);

  // Draw saw visuals
  drawSaws();

  // Fake dual visual
  ctx.fillStyle = "rgba(255,0,200,0.3)";
  ctx.fillRect(wave.x, canvas.height - wave.y, wave.size, wave.size);

  // Draw wave
  ctx.fillStyle = "#ffffff";
  ctx.shadowBlur = 15;
  ctx.shadowColor = "#ff00cc";
  ctx.fillRect(wave.x, wave.y, wave.size, wave.size);
  ctx.shadowBlur = 0;

  createParticle(wave.x, wave.y);

  // Draw particles
  particles.forEach((p, i) => {
    p.alpha -= 0.02;
    p.x -= speed;
    ctx.fillStyle = `rgba(255,0,200,${p.alpha})`;
    ctx.fillRect(p.x, p.y, p.size, p.size);

    if (p.alpha <= 0) particles.splice(i, 1);
  });
}

window.addEventListener("mousedown", () => keys.pressed = true);
window.addEventListener("mouseup", () => keys.pressed = false);
window.addEventListener("touchstart", () => keys.pressed = true);
window.addEventListener("touchend", () => keys.pressed = false);

update();
