'use strict';
/* Twin Lanterns — small canvas drawing helpers shared by every scene.
   Scenes are painted in a 590x440 logical space; the canvas backing
   store is twice that, so shapes stay crisp on retina displays. */
const SCENE_W = 590;
const SCENE_H = 440;

/* Deterministic scatter: the same seed always yields the same sequence,
   so both twin panels place stars, pebbles and sparkles identically. */
function seededRandom(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function fillCircle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function strokeCircle(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

function fillEllipse(ctx, x, y, rx, ry, color, rotation) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2);
  ctx.fill();
}

function fillRoundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function fillTriangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

function drawLine(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function verticalGradient(ctx, yTop, yBottom, stops) {
  const grad = ctx.createLinearGradient(0, yTop, 0, yBottom);
  for (const [offset, color] of stops) grad.addColorStop(offset, color);
  return grad;
}

function paintSky(ctx, stops, bottom) {
  ctx.fillStyle = verticalGradient(ctx, 0, bottom || SCENE_H, stops);
  ctx.fillRect(0, 0, SCENE_W, bottom || SCENE_H);
}

/* A soft round cloud made of overlapping puffs. */
function drawCloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 42 * scale, 17 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 28 * scale, y + 5 * scale, 27 * scale, 13 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 30 * scale, y + 5 * scale, 29 * scale, 14 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 2 * scale, y - 11 * scale, 28 * scale, 16 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

/* Five-point star centred on (x, y). */
function drawStar(ctx, x, y, r, color, rotation) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = (rotation || -Math.PI / 2) + (i * Math.PI) / 5;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/* Scatter `count` tiny four-point sparkles inside a box, seeded. */
function scatterSparkles(ctx, seed, count, box, color, maxR) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = box.x + rand() * box.w;
    const y = box.y + rand() * box.h;
    const r = 2 + rand() * (maxR || 3);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 1.8);
    ctx.quadraticCurveTo(x, y, x + r * 1.8, y);
    ctx.quadraticCurveTo(x, y, x, y + r * 1.8);
    ctx.quadraticCurveTo(x, y, x - r * 1.8, y);
    ctx.quadraticCurveTo(x, y, x, y - r * 1.8);
    ctx.fill();
  }
}

/* A simple leafy tree: trunk plus three canopy blobs. */
function drawTree(ctx, x, groundY, scale, trunkColor, leafColors) {
  ctx.fillStyle = trunkColor;
  ctx.beginPath();
  ctx.moveTo(x - 6 * scale, groundY);
  ctx.quadraticCurveTo(x - 3 * scale, groundY - 44 * scale, x - 2 * scale, groundY - 62 * scale);
  ctx.lineTo(x + 3 * scale, groundY - 62 * scale);
  ctx.quadraticCurveTo(x + 4 * scale, groundY - 40 * scale, x + 7 * scale, groundY);
  ctx.closePath();
  ctx.fill();
  fillCircle(ctx, x - 24 * scale, groundY - 74 * scale, 24 * scale, leafColors[0]);
  fillCircle(ctx, x + 24 * scale, groundY - 74 * scale, 24 * scale, leafColors[0]);
  fillCircle(ctx, x, groundY - 98 * scale, 30 * scale, leafColors[1]);
  fillCircle(ctx, x - 12 * scale, groundY - 88 * scale, 17 * scale, leafColors[2]);
  fillCircle(ctx, x + 14 * scale, groundY - 84 * scale, 15 * scale, leafColors[2]);
}

/* A perched songbird facing right; `body` and `wing` pick its colours. */
function drawBird(ctx, x, y, scale, body, wing, belly) {
  fillEllipse(ctx, x, y, 17 * scale, 12 * scale, body, -0.25);
  fillEllipse(ctx, x + 4 * scale, y + 5 * scale, 10 * scale, 7 * scale, belly, -0.25);
  fillCircle(ctx, x + 14 * scale, y - 9 * scale, 9 * scale, body);
  fillTriangle(ctx, x + 21 * scale, y - 11 * scale, x + 31 * scale, y - 7 * scale, x + 21 * scale, y - 4 * scale, '#f59e0b');
  fillCircle(ctx, x + 16 * scale, y - 11 * scale, 2.1 * scale, '#1f2937');
  fillEllipse(ctx, x - 3 * scale, y - 2 * scale, 11 * scale, 6 * scale, wing, -0.5);
  fillTriangle(ctx, x - 14 * scale, y + 2 * scale, x - 30 * scale, y + 12 * scale, x - 12 * scale, y + 10 * scale, wing);
}

/* A striped awning / roof band with scalloped lower edge. */
function drawStripedBand(ctx, x, y, w, h, colorA, colorB, stripes) {
  const stripeW = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fillRect(x + i * stripeW, y, stripeW + 1, h);
    ctx.beginPath();
    ctx.arc(x + i * stripeW + stripeW / 2, y + h, stripeW / 2, 0, Math.PI);
    ctx.fill();
  }
}

/* Soft drop shadow ellipse under an object standing on the ground. */
function groundShadow(ctx, x, y, rx) {
  fillEllipse(ctx, x, y, rx, rx * 0.22, 'rgba(30, 27, 75, 0.18)');
}
