const game = document.getElementById('game');
const canvas = document.getElementById('game-canvas');
const context = canvas.getContext('2d');
const birdButton = document.getElementById('bird');
const birdShape = new Path2D('M2 14 L12 10 L16 2 L19 10 L30 8 L21 15 L14 22 L12 16 Z');
const ROUND_SECONDS = 20;
const FOLLOW = matchMedia('(pointer: coarse)').matches ? .3 : .1;
let round = null;
let frame = 0;

function startRound() {
  const scale = devicePixelRatio;
  const width = canvas.width = innerWidth * scale;
  const height = canvas.height = innerHeight * scale;
  round = {
    width, height, scale,
    x: width * .2, y: height / 2,
    targetX: width * .2, targetY: height / 2,
    startedAt: performance.now(),
    score: 0,
    trail: [],
    obstacles: Array.from({ length: 6 }, () => ({
      x: Math.random() * width + width * .3,
      y: Math.random() * height,
      radius: (40 + Math.random() * 80) * scale,
      kind: Math.floor(Math.random() * 3),
      speed: (.5 + Math.random() * .8) * scale,
    })),
    dots: Array.from({ length: 6 }, () => ({ x: Math.random() * width, y: Math.random() * height })),
    over: false,
  };
  game.classList.add('open');
  cancelAnimationFrame(frame);
  drawFrame();
}

function moveWorld(secondsLeft) {
  const { width, height, scale } = round;
  round.x += (round.targetX - round.x) * FOLLOW;
  round.y += (round.targetY - round.y) * FOLLOW;
  round.trail.push([round.x, round.y]);

  round.obstacles.forEach(shape => {
    shape.x -= shape.speed;
    if (shape.x < -shape.radius * 2) {
      shape.x = width + shape.radius;
      shape.y = Math.random() * height;
    }
    if (Math.hypot(shape.x - round.x, shape.y - round.y) < shape.radius * .8) {
      round.score = Math.max(0, round.score - 1);
      shape.x += shape.radius;
    }
  });

  round.dots.forEach(dot => {
    dot.x -= 1.3 * scale;
    if (dot.x < -20) {
      dot.x = width + 20;
      dot.y = Math.random() * height;
    }
    if (Math.hypot(dot.x - round.x, dot.y - round.y) < 26 * scale) {
      round.score++;
      dot.x = width + 40;
      dot.y = Math.random() * height;
    }
  });

  if (secondsLeft <= 0) round.over = true;
}

function drawTrail(ink, accent) {
  const { scale, over, trail } = round;
  context.strokeStyle = over ? ink : accent;
  context.globalAlpha = over ? 1 : .7;
  context.lineWidth = (over ? 2.5 : 2) * scale;
  context.beginPath();
  trail.forEach(([x, y], i) => {
    const shiftedX = over ? x : x - (trail.length - i) * 1.3 * scale;
    if (i) context.lineTo(shiftedX, y);
    else context.moveTo(shiftedX, y);
  });
  context.stroke();
  context.globalAlpha = 1;
}

function drawObstacle(shape) {
  const { x, y, radius } = shape;
  context.beginPath();
  if (shape.kind === 0) {
    context.arc(x, y, radius, 0, Math.PI * 2);
  } else if (shape.kind === 1) {
    context.rect(x - radius, y - radius, radius * 2, radius * 2);
  } else {
    context.moveTo(x, y - radius);
    context.lineTo(x + radius, y + radius);
    context.lineTo(x - radius, y + radius);
    context.closePath();
  }
  context.fill();
}

function drawPlaying(ink, accent) {
  const { scale } = round;
  context.fillStyle = ink;
  round.obstacles.forEach(drawObstacle);

  context.fillStyle = accent;
  round.dots.forEach(dot => {
    context.beginPath();
    context.arc(dot.x, dot.y, 8 * scale, 0, Math.PI * 2);
    context.fill();
  });

  context.save();
  context.translate(round.x - 40 * scale, round.y - 30 * scale);
  context.scale(2.6 * scale, 2.6 * scale);
  context.fillStyle = accent;
  context.strokeStyle = ink;
  context.lineWidth = .4;
  context.fill(birdShape);
  context.stroke(birdShape);
  context.restore();
}

function drawResult(ink, accent) {
  const { scale, height } = round;
  const label = 'Dein Flug: ';
  context.fillStyle = ink;
  context.font = `500 ${32 * scale}px Geist, sans-serif`;
  context.fillText(label, 32 * scale, height - 56 * scale);
  context.fillStyle = accent;
  context.fillText(`${round.score} ${round.score === 1 ? 'Farbpunkt' : 'Farbpunkte'}`, 32 * scale + context.measureText(label).width, height - 56 * scale);
  context.fillStyle = ink;
  context.font = `${15 * scale}px Geist, sans-serif`;
  context.fillText('Klicken oder tippen für eine neue Runde', 32 * scale, height - 28 * scale);
}

function drawFrame() {
  const styles = getComputedStyle(document.body);
  const ink = styles.color;
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--acc').trim();
  const secondsLeft = Math.max(0, ROUND_SECONDS - (performance.now() - round.startedAt) / 1000);

  context.fillStyle = styles.backgroundColor;
  context.fillRect(0, 0, round.width, round.height);

  if (!round.over) moveWorld(secondsLeft);
  drawTrail(ink, accent);
  if (round.over) drawResult(ink, accent);
  else drawPlaying(ink, accent);

  document.getElementById('score').textContent = round.over
    ? 'Runde vorbei'
    : `Farbpunkte: ${round.score} · Zeit: ${Math.ceil(secondsLeft)} s`;
  frame = requestAnimationFrame(drawFrame);
}

function steer(event) {
  if (!round) return;
  round.targetX = event.clientX * devicePixelRatio;
  round.targetY = event.clientY * devicePixelRatio;
}

function closeGame() {
  game.classList.remove('open');
  cancelAnimationFrame(frame);
  birdButton.focus();
}

canvas.addEventListener('pointermove', steer);
canvas.addEventListener('pointerdown', event => {
  if (round && round.over) startRound();
  else steer(event);
});
birdButton.addEventListener('click', startRound);
document.getElementById('game-close').addEventListener('click', closeGame);

let typedKeys = '';
addEventListener('keydown', event => {
  if (event.key === 'Escape' && game.classList.contains('open')) closeGame();
  typedKeys = (typedKeys + event.key.toLowerCase()).slice(-5);
  if (typedKeys === 'vogel') startRound();
});
