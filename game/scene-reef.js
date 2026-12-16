'use strict';
/* Scene 4 — Coral Reef (expert, 7 differences).
   A sunlit reef with a turtle, an octopus and a sunken treasure chest. */
const REEF_SCENE = {
  id: 'reef',
  title: 'Coral Reef',
  subtitle: 'Expert · 7 differences',
  icon: '🐢',
  accent: '#2dd4bf',
  differences: [
    { id: 'jellyfish-colour', x: 196, y: 84, r: 40, label: 'the jellyfish changed colour' },
    { id: 'clownfish-stripes', x: 128, y: 152, r: 40, label: 'the clownfish lost a stripe' },
    { id: 'turtle-shell-star', x: 318, y: 196, r: 42, label: 'the star on the turtle shell vanished' },
    { id: 'seahorse-colour', x: 504, y: 158, r: 40, label: 'the seahorse changed colour' },
    { id: 'octopus-pearl', x: 392, y: 292, r: 46, label: 'the octopus swapped its pearl for a shell' },
    { id: 'treasure-chest', x: 112, y: 372, r: 42, label: 'the treasure chest lid closed' },
    { id: 'sand-starfish', x: 300, y: 398, r: 38, label: 'the starfish on the sand changed colour' },
  ],
  draw: drawReefScene,
};

function drawReefScene(ctx, variant) {
  paintSky(ctx, [[0, '#67e8f9'], [0.35, '#22d3ee'], [0.7, '#0891b2'], [1, '#155e75']], SCENE_H);
  drawLightRays(ctx);
  drawDistantReef(ctx);
  drawFishSchool(ctx);
  drawJellyfish(ctx, variant);
  drawClownfishPair(ctx, variant);
  drawSeaTurtle(ctx, variant);
  drawSeahorse(ctx, variant);
  drawSandyFloor(ctx);
  drawCoralGarden(ctx);
  drawTreasureChest(ctx, variant);
  drawOctopus(ctx, variant);
  drawSandStarfish(ctx, variant);
  drawBubbles(ctx);
}

function drawLightRays(ctx) {
  ctx.fillStyle = 'rgba(236, 254, 255, 0.16)';
  const rays = [[70, 60], [190, 46], [330, 70], [470, 50]];
  for (const [x, w] of rays) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + w, 0);
    ctx.lineTo(x + w + 90, 330);
    ctx.lineTo(x + 40, 330);
    ctx.closePath();
    ctx.fill();
  }
  /* Rippled surface line. */
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  for (let x = 8; x < SCENE_W - 30; x += 52) {
    ctx.beginPath();
    ctx.arc(x + 20, 12, 20, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }
}

function drawDistantReef(ctx) {
  ctx.fillStyle = 'rgba(21, 94, 117, 0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 356);
  ctx.quadraticCurveTo(90, 300, 190, 340);
  ctx.quadraticCurveTo(300, 382, 420, 332);
  ctx.quadraticCurveTo(520, 296, 590, 340);
  ctx.lineTo(590, 440);
  ctx.lineTo(0, 440);
  ctx.closePath();
  ctx.fill();
  /* Silhouette corals on the far ridge. */
  ctx.strokeStyle = 'rgba(21, 94, 117, 0.7)';
  ctx.lineCap = 'round';
  for (const [x, h] of [[60, 44], [240, 36], [430, 48], [545, 38]]) {
    ctx.lineWidth = 9;
    drawLine(ctx, x, 348, x, 348 - h, 'rgba(21,94,117,0.7)', 9);
    drawLine(ctx, x, 348 - h * 0.6, x - 18, 348 - h, 'rgba(21,94,117,0.7)', 7);
    drawLine(ctx, x, 348 - h * 0.75, x + 18, 348 - h - 8, 'rgba(21,94,117,0.7)', 7);
  }
}

function drawFishSchool(ctx) {
  const rand = seededRandom(112233);
  for (let i = 0; i < 14; i++) {
    const x = 250 + rand() * 210;
    const y = 52 + rand() * 66;
    drawTinyFish(ctx, x, y, 0.55 + rand() * 0.4, i % 3 === 0 ? '#fde047' : '#93c5fd');
  }
  for (let i = 0; i < 8; i++) {
    const x = 30 + rand() * 130;
    const y = 220 + rand() * 60;
    drawTinyFish(ctx, x, y, 0.5 + rand() * 0.35, '#fda4af');
  }
}

function drawTinyFish(ctx, x, y, scale, color) {
  const s = scale;
  fillEllipse(ctx, x, y, 13 * s, 7 * s, color);
  fillTriangle(ctx, x - 11 * s, y, x - 21 * s, y - 8 * s, x - 21 * s, y + 8 * s, color);
  fillCircle(ctx, x + 7 * s, y - 2 * s, 2 * s, '#164e63');
}

function drawJellyfish(ctx, variant) {
  const x = 196;
  const y = 84;
  /* Difference 1: rose pink in one panel, violet in the twin. */
  const bell = variant === 1 ? 'rgba(167, 139, 250, 0.88)' : 'rgba(244, 114, 182, 0.88)';
  const bellLight = variant === 1 ? 'rgba(221, 214, 254, 0.95)' : 'rgba(251, 207, 232, 0.95)';
  /* Trailing tentacles first, behind the bell. */
  ctx.strokeStyle = bell;
  ctx.lineWidth = 4.4;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 13, y + 16);
    ctx.bezierCurveTo(x + i * 13 - 10, y + 44, x + i * 13 + 10, y + 62, x + i * 12, y + 88 - Math.abs(i) * 8);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y + 14, 34, Math.PI, 0);
  ctx.quadraticCurveTo(x + 22, y + 26, x + 10, y + 18);
  ctx.quadraticCurveTo(x, y + 28, x - 10, y + 18);
  ctx.quadraticCurveTo(x - 22, y + 26, x - 34, y + 14);
  ctx.closePath();
  ctx.fillStyle = bell;
  ctx.fill();
  fillEllipse(ctx, x - 10, y - 6, 15, 10, bellLight, -0.4);
  fillCircle(ctx, x - 8, y + 2, 3.2, '#831843');
  fillCircle(ctx, x + 9, y + 2, 3.2, '#831843');
  ctx.strokeStyle = '#831843';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y + 5, 6, Math.PI * 0.2, Math.PI * 0.8);
  ctx.stroke();
  fillCircle(ctx, x - 19, y + 8, 4.4, 'rgba(255,255,255,0.55)');
  fillCircle(ctx, x + 20, y + 8, 4.4, 'rgba(255,255,255,0.55)');
}

function drawClownfishPair(ctx, variant) {
  drawClownfish(ctx, 128, 152, 1.15, variant);
  drawClownfish(ctx, 176, 196, 0.8, 0);
  /* Their anemone home below. */
  drawAnemone(ctx, 140, 262, '#c084fc');
}

function drawClownfish(ctx, x, y, scale, variant) {
  const s = scale;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, 34 * s, 20 * s, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#f97316';
  ctx.fillRect(x - 36 * s, y - 22 * s, 72 * s, 44 * s);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 12 * s, y - 22 * s, 11 * s, 44 * s);
  /* Difference 2: the middle white stripe is missing in the twin. */
  if (variant === 0) ctx.fillRect(x - 12 * s, y - 22 * s, 10 * s, 44 * s);
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 2.4 * s;
  ctx.strokeRect(x + 12 * s, y - 22 * s, 11 * s, 44 * s);
  if (variant === 0) ctx.strokeRect(x - 12 * s, y - 22 * s, 10 * s, 44 * s);
  ctx.restore();
  fillTriangle(ctx, x - 30 * s, y, x - 50 * s, y - 17 * s, x - 50 * s, y + 17 * s, '#fb923c');
  fillEllipse(ctx, x - 2 * s, y + 8 * s, 13 * s, 7 * s, '#fdba74', 0.6);
  fillEllipse(ctx, x - 4 * s, y - 19 * s, 16 * s, 7 * s, '#fb923c', -0.25);
  fillCircle(ctx, x + 24 * s, y - 5 * s, 4.6 * s, '#ffffff');
  fillCircle(ctx, x + 25 * s, y - 5 * s, 2.6 * s, '#1f2937');
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.arc(x + 28 * s, y + 4 * s, 6 * s, Math.PI * 0.1, Math.PI * 0.7);
  ctx.stroke();
}

function drawAnemone(ctx, x, y, color) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const rand = seededRandom(2468);
  for (let i = 0; i < 26; i++) {
    const angle = Math.PI + (i / 25) * Math.PI;
    const len = 26 + rand() * 20;
    const tipX = x + Math.cos(angle) * len;
    const tipY = y + Math.sin(angle) * len * 0.8;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(angle) * len * 0.5, y + Math.sin(angle) * len * 0.5 - 6, tipX, tipY);
    ctx.stroke();
    fillCircle(ctx, tipX, tipY, 4.4, '#e9d5ff');
  }
  fillEllipse(ctx, x, y + 4, 30, 12, '#9333ea');
}

function drawSeaTurtle(ctx, variant) {
  const x = 318;
  const y = 202;
  /* Flippers behind and in front of the shell. */
  fillEllipse(ctx, x - 62, y + 30, 30, 13, '#15803d', 0.65);
  fillEllipse(ctx, x + 58, y + 38, 28, 12, '#16a34a', -0.55);
  fillEllipse(ctx, x - 48, y - 34, 26, 11, '#16a34a', -0.7);
  /* Head with a friendly face. */
  fillCircle(ctx, x + 88, y - 16, 21, '#22c55e');
  fillEllipse(ctx, x + 102, y - 8, 12, 9, '#4ade80');
  fillCircle(ctx, x + 92, y - 22, 4.6, '#14532d');
  fillCircle(ctx, x + 93.5, y - 23.5, 1.6, '#ffffff');
  ctx.strokeStyle = '#14532d';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(x + 100, y - 6, 7, Math.PI * 0.15, Math.PI * 0.8);
  ctx.stroke();
  fillCircle(ctx, x + 82, y - 8, 5, 'rgba(244, 114, 182, 0.6)');
  /* Domed shell with a honeycomb of plates. */
  ctx.fillStyle = '#166534';
  ctx.beginPath();
  ctx.ellipse(x, y, 78, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.ellipse(x, y - 4, 68, 45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(220, 252, 231, 0.55)';
  ctx.lineWidth = 3;
  const plates = [[-38, -22], [0, -30], [38, -22], [-44, 12], [44, 12], [-14, 22], [20, 24]];
  for (const [dx, dy] of plates) {
    ctx.beginPath();
    ctx.ellipse(x + dx, y + dy, 19, 14, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillEllipse(ctx, x - 26, y - 30, 26, 12, 'rgba(187, 247, 208, 0.5)', -0.4);
  /* Difference 3: a golden star sits at the shell's centre, or not. */
  if (variant === 0) drawStar(ctx, x, y - 2, 21, '#facc15');
  else fillEllipse(ctx, x, y - 2, 19, 14, '#22c55e');
  /* Little tail. */
  fillTriangle(ctx, x - 74, y + 8, x - 94, y + 20, x - 70, y + 26, '#15803d');
}

function drawSeahorse(ctx, variant) {
  const x = 504;
  const y = 158;
  /* Difference 4: golden in one panel, coral red in the twin. */
  const body = variant === 1 ? '#f43f5e' : '#f59e0b';
  const belly = variant === 1 ? '#fda4af' : '#fde68a';
  const fin = variant === 1 ? '#fb7185' : '#fbbf24';
  /* Curled tail. */
  ctx.strokeStyle = body;
  ctx.lineCap = 'round';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(x - 4, y + 52);
  ctx.bezierCurveTo(x - 26, y + 78, x + 16, y + 92, x + 14, y + 70);
  ctx.stroke();
  /* S-curved body. */
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.moveTo(x, y - 34);
  ctx.bezierCurveTo(x + 16, y - 6, x - 14, y + 22, x - 2, y + 54);
  ctx.stroke();
  ctx.strokeStyle = belly;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x + 8, y - 24);
  ctx.bezierCurveTo(x + 20, y + 2, x - 2, y + 26, x + 6, y + 48);
  ctx.stroke();
  /* Belly rings. */
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.4)';
  ctx.lineWidth = 2.6;
  for (const dy of [-16, 2, 20, 38]) {
    ctx.beginPath();
    ctx.arc(x + 2, y + dy, 13, Math.PI * 0.15, Math.PI * 0.9);
    ctx.stroke();
  }
  /* Head, snout and coronet. */
  fillEllipse(ctx, x + 6, y - 44, 17, 14, body, 0.3);
  fillRoundRect(ctx, x + 16, y - 50, 26, 11, 5, body);
  fillCircle(ctx, x + 43, y - 44, 4, belly);
  fillCircle(ctx, x + 8, y - 50, 4.6, '#ffffff');
  fillCircle(ctx, x + 9, y - 50, 2.6, '#1f2937');
  drawStar(ctx, x - 4, y - 62, 10, fin);
  /* Fluttering dorsal fin. */
  fillEllipse(ctx, x - 20, y + 2, 17, 10, fin, -0.7);
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.45)';
  ctx.lineWidth = 2.2;
  for (const dy of [-6, 0, 6]) drawLine(ctx, x - 8, y + dy, x - 32, y + dy - 8, 'rgba(120,53,15,0.45)', 2.2);
  fillCircle(ctx, x + 14, y - 36, 4.4, 'rgba(244, 114, 182, 0.65)');
}

function drawSandyFloor(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 372, SCENE_H, [[0, '#fde68a'], [1, '#f59e0b']]);
  ctx.beginPath();
  ctx.moveTo(0, 392);
  ctx.quadraticCurveTo(160, 366, 320, 386);
  ctx.quadraticCurveTo(470, 402, 590, 380);
  ctx.lineTo(590, 440);
  ctx.lineTo(0, 440);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.45)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [x, y, w] of [[60, 420, 70], [220, 428, 84], [420, 424, 76], [520, 412, 54]]) {
    ctx.beginPath();
    ctx.arc(x, y, w / 2, Math.PI * 1.14, Math.PI * 1.86);
    ctx.stroke();
  }
  const rand = seededRandom(13579);
  for (let i = 0; i < 30; i++) {
    fillEllipse(ctx, 12 + rand() * 566, 398 + rand() * 36, 2.5 + rand() * 4, 1.8 + rand() * 2.4, rand() > 0.5 ? '#fbbf24' : '#fff7ed');
  }
}

function drawCoralGarden(ctx) {
  drawBranchCoral(ctx, 52, 398, 1.0, '#fb7185');
  drawBranchCoral(ctx, 548, 392, 1.1, '#f472b6');
  drawBranchCoral(ctx, 398, 404, 0.72, '#c084fc');
  drawSeaweed(ctx, 214, 410, 1.0);
  drawSeaweed(ctx, 238, 412, 0.78);
  drawSeaweed(ctx, 356, 414, 0.9);
  /* Brain coral domes. */
  for (const [x, y, r, color] of [[168, 410, 24, '#f59e0b'], [492, 416, 20, '#34d399']]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.4)';
    ctx.lineWidth = 2.4;
    for (const rr of [0.72, 0.45]) {
      ctx.beginPath();
      ctx.arc(x, y, r * rr, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
  }
}

function drawBranchCoral(ctx, x, baseY, scale, color) {
  const s = scale;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branches = [
    [0, 0, -6, -52, 13], [0, -18, -30, -58, 10], [0, -26, 28, -66, 10],
    [-18, -40, -38, -78, 8], [16, -44, 34, -84, 8], [-4, -40, -2, -88, 9],
  ];
  for (const [x1, y1, x2, y2, w] of branches) {
    drawLine(ctx, x + x1 * s, baseY + y1 * s, x + x2 * s, baseY + y2 * s, color, w * s);
    fillCircle(ctx, x + x2 * s, baseY + y2 * s, (w / 2 + 1.5) * s, '#fff1f2');
  }
}

function drawSeaweed(ctx, x, baseY, scale) {
  const s = scale;
  for (const [dx, color, lean] of [[-12, '#15803d', -16], [0, '#16a34a', 6], [12, '#22c55e', 18]]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + dx * s - 6 * s, baseY);
    ctx.bezierCurveTo(
      x + dx * s - 14 * s, baseY - 40 * s,
      x + dx * s + lean * s, baseY - 66 * s,
      x + dx * s + lean * 0.6 * s, baseY - 96 * s);
    ctx.bezierCurveTo(
      x + dx * s + lean * s + 10 * s, baseY - 62 * s,
      x + dx * s + 12 * s, baseY - 36 * s,
      x + dx * s + 6 * s, baseY);
    ctx.closePath();
    ctx.fill();
  }
}

function drawTreasureChest(ctx, variant) {
  const x = 112;
  const baseY = 408;
  groundShadow(ctx, x, baseY + 6, 58);
  /* Difference 6: lid thrown open with gems, or shut in the twin. */
  if (variant === 0) {
    ctx.save();
    ctx.translate(x - 44, baseY - 34);
    ctx.rotate(-0.85);
    fillRoundRect(ctx, 0, -30, 88, 32, 14, '#92400e');
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, -30, 88, 10);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(38, -30, 12, 32);
    ctx.restore();
    /* Heap of gold and gems spilling out. */
    fillEllipse(ctx, x, baseY - 36, 42, 17, '#facc15');
    fillCircle(ctx, x - 22, baseY - 42, 9, '#fde047');
    fillCircle(ctx, x + 4, baseY - 48, 10, '#fde047');
    fillCircle(ctx, x + 26, baseY - 40, 8, '#facc15');
    drawGem(ctx, x - 8, baseY - 52, 9, '#38bdf8');
    drawGem(ctx, x + 18, baseY - 50, 8, '#f472b6');
    drawGem(ctx, x - 30, baseY - 38, 7, '#4ade80');
  } else {
    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.arc(x, baseY - 34, 45, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.arc(x, baseY - 34, 45, Math.PI * 1.06, Math.PI * 1.5);
    ctx.lineTo(x, baseY - 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(x - 6, baseY - 79, 12, 45);
  }
  /* Chest body with iron bands and a padlock. */
  fillRoundRect(ctx, x - 46, baseY - 36, 92, 40, 6, '#78350f');
  ctx.fillStyle = '#92400e';
  ctx.fillRect(x - 46, baseY - 36, 92, 10);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(x - 40, baseY - 36, 9, 40);
  ctx.fillRect(x + 31, baseY - 36, 9, 40);
  fillRoundRect(ctx, x - 11, baseY - 30, 22, 24, 5, '#f59e0b');
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, baseY - 30, 8, Math.PI, 0);
  ctx.stroke();
  fillCircle(ctx, x, baseY - 20, 4, '#451a03');
  drawLine(ctx, x, baseY - 18, x, baseY - 12, '#451a03', 3.4);
  /* Spilled coins on the sand. */
  for (const [dx, dy] of [[-58, 2], [-44, 8], [52, 4], [64, 10], [38, 10]]) {
    fillEllipse(ctx, x + dx, baseY + dy, 8, 4.4, '#fde047');
    strokeCircle(ctx, x + dx, baseY + dy, 4, '#f59e0b', 1.8);
  }
}

function drawGem(ctx, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x + size * 0.8, y - size * 0.2);
  ctx.lineTo(x, y + size);
  ctx.lineTo(x - size * 0.8, y - size * 0.2);
  ctx.closePath();
  ctx.fill();
  fillTriangle(ctx, x, y - size, x + size * 0.8, y - size * 0.2, x, y - size * 0.2, 'rgba(255,255,255,0.65)');
}

function drawOctopus(ctx, variant) {
  const x = 452;
  const y = 330;
  groundShadow(ctx, x, y + 62, 62);
  /* Curling tentacles with pale suckers. */
  ctx.strokeStyle = '#9333ea';
  ctx.lineCap = 'round';
  const tentacles = [
    [-38, 34, -66, 58, -48, 66], [-16, 44, -30, 70, -8, 68],
    [10, 46, 8, 74, 30, 66], [34, 36, 58, 60, 44, 70],
    [44, 12, 74, 26, 66, 46],
  ];
  for (const [x1, y1, cx, cy, x2, y2] of tentacles) {
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(x + x1, y + y1);
    ctx.quadraticCurveTo(x + cx, y + cy, x + x2, y + y2);
    ctx.stroke();
  }
  ctx.fillStyle = '#e9d5ff';
  for (const [dx, dy] of [[-52, 58], [-20, 64], [18, 66], [50, 58], [66, 36]]) {
    fillCircle(ctx, x + dx, y + dy, 4.4, '#e9d5ff');
  }
  /* One raised tentacle holding its treasure — difference 5. */
  ctx.strokeStyle = '#a855f7';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(x - 42, y + 8);
  ctx.quadraticCurveTo(x - 74, y - 12, x - 66, y - 40);
  ctx.stroke();
  if (variant === 0) {
    const pearlGlow = ctx.createRadialGradient(x - 66, y - 52, 2, x - 66, y - 52, 30);
    pearlGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    pearlGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = pearlGlow;
    ctx.fillRect(x - 98, y - 84, 64, 64);
    fillCircle(ctx, x - 66, y - 52, 14, '#fdf4ff');
    fillCircle(ctx, x - 71, y - 58, 5, '#ffffff');
    strokeCircle(ctx, x - 66, y - 52, 14, '#e9d5ff', 2.4);
  } else {
    drawScallopShell(ctx, x - 66, y - 52, 19, '#fb923c');
  }
  /* Domed head with spots and a sleepy smile. */
  ctx.fillStyle = '#a855f7';
  ctx.beginPath();
  ctx.arc(x, y + 22, 52, Math.PI, 0);
  ctx.quadraticCurveTo(x + 40, y + 52, x, y + 50);
  ctx.quadraticCurveTo(x - 40, y + 52, x - 52, y + 22);
  ctx.closePath();
  ctx.fill();
  fillEllipse(ctx, x - 18, y - 14, 20, 12, 'rgba(233, 213, 255, 0.55)', -0.4);
  for (const [dx, dy, r] of [[-30, 2, 6], [26, -12, 7], [36, 14, 5], [-8, -24, 5]]) {
    fillCircle(ctx, x + dx, y + dy, r, '#c084fc');
  }
  fillCircle(ctx, x - 17, y + 16, 8, '#ffffff');
  fillCircle(ctx, x + 17, y + 16, 8, '#ffffff');
  fillCircle(ctx, x - 16, y + 17, 4.2, '#1f2937');
  fillCircle(ctx, x + 18, y + 17, 4.2, '#1f2937');
  fillCircle(ctx, x - 17.5, y + 15, 1.5, '#ffffff');
  fillCircle(ctx, x + 16.5, y + 15, 1.5, '#ffffff');
  ctx.strokeStyle = '#581c87';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y + 28, 10, Math.PI * 0.18, Math.PI * 0.82);
  ctx.stroke();
  fillCircle(ctx, x - 33, y + 30, 6, 'rgba(244, 114, 182, 0.65)');
  fillCircle(ctx, x + 33, y + 30, 6, 'rgba(244, 114, 182, 0.65)');
  /* Tiny bow on top. */
  fillTriangle(ctx, x + 22, y - 30, x + 40, y - 40, x + 40, y - 20, '#ec4899');
  fillTriangle(ctx, x + 22, y - 30, x + 6, y - 40, x + 6, y - 20, '#ec4899');
  fillCircle(ctx, x + 22, y - 30, 5.5, '#be185d');
}

function drawScallopShell(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + r * 0.7);
  ctx.arc(x, y, r, Math.PI * 0.95, Math.PI * 2.05);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(154, 52, 18, 0.6)';
  ctx.lineWidth = 2.4;
  for (let i = 0; i <= 4; i++) {
    const angle = Math.PI + (i / 4) * Math.PI;
    drawLine(ctx, x, y + r * 0.65, x + Math.cos(angle) * r, y + Math.sin(angle) * r, 'rgba(154,52,18,0.6)', 2.4);
  }
  fillEllipse(ctx, x, y + r * 0.72, r * 0.42, r * 0.24, '#c2410c');
}

function drawSandStarfish(ctx, variant) {
  /* Difference 7: orange starfish, or a teal one in the twin. */
  const color = variant === 1 ? '#14b8a6' : '#f97316';
  const pale = variant === 1 ? '#99f6e4' : '#ffedd5';
  drawStar(ctx, 300, 402, 25, color, -Math.PI / 2 + 0.3);
  fillCircle(ctx, 300, 402, 5.5, pale);
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + 0.3 + (i * Math.PI * 2) / 5;
    fillCircle(ctx, 300 + Math.cos(angle) * 14, 402 + Math.sin(angle) * 14, 3.2, pale);
    fillCircle(ctx, 300 + Math.cos(angle) * 20, 402 + Math.sin(angle) * 20, 2.4, pale);
  }
  fillCircle(ctx, 296, 398, 2.2, '#164e63');
  fillCircle(ctx, 304, 398, 2.2, '#164e63');
}

function drawBubbles(ctx) {
  const rand = seededRandom(97531);
  for (let i = 0; i < 42; i++) {
    const x = 14 + rand() * 562;
    const y = 26 + rand() * 360;
    const r = 2.4 + rand() * 6;
    ctx.strokeStyle = 'rgba(236, 254, 255, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    fillCircle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.8)');
  }
}
