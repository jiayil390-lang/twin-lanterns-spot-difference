'use strict';
/* Scene 3 — Desert Oasis (hard, 7 differences).
   Midday dunes, a spring pool, a resting camel and a striped tent. */
const OASIS_SCENE = {
  id: 'oasis',
  title: 'Desert Oasis',
  subtitle: 'Hard · 7 differences',
  icon: '🐪',
  accent: '#fb923c',
  differences: [
    { id: 'palm-dates', x: 156, y: 146, r: 44, label: 'the palm dates ripened to a new colour' },
    { id: 'sky-vulture', x: 438, y: 78, r: 40, label: 'the circling bird vanished' },
    { id: 'tent-flag', x: 488, y: 196, r: 38, label: 'the tent flag changed colour' },
    { id: 'camel-blanket', x: 322, y: 286, r: 42, label: 'the camel blanket was swapped' },
    { id: 'cactus-flower', x: 62, y: 322, r: 38, label: 'the cactus flower changed colour' },
    { id: 'pool-frog', x: 206, y: 382, r: 40, label: 'the frog hopped off its lily pad' },
    { id: 'clay-pot', x: 522, y: 374, r: 40, label: 'one clay pot is missing' },
  ],
  draw: drawOasisScene,
};

function drawOasisScene(ctx, variant) {
  paintSky(ctx, [[0, '#38bdf8'], [0.55, '#7dd3fc'], [0.85, '#bae6fd'], [1, '#fef3c7']], 300);
  drawDesertSun(ctx);
  drawSkyBird(ctx, variant);
  drawCloud(ctx, 120, 56, 0.7, 'rgba(255,255,255,0.9)');
  drawCloud(ctx, 330, 40, 0.55, 'rgba(255,255,255,0.8)');
  drawFarDunes(ctx);
  drawOasisPool(ctx, variant);
  drawPalmTree(ctx, 128, 330, 1.15, variant);
  drawPalmTree(ctx, 238, 318, 0.8, 0);
  drawStripedTent(ctx, variant);
  drawRestingCamel(ctx, variant);
  drawCactus(ctx, variant);
  drawClayPots(ctx, variant);
  drawOasisForeground(ctx);
}

function drawDesertSun(ctx) {
  const glow = ctx.createRadialGradient(540, 52, 6, 540, 52, 110);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.85)');
  glow.addColorStop(1, 'rgba(253, 224, 71, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(420, 0, 170, 170);
  fillCircle(ctx, 540, 52, 30, '#facc15');
  fillCircle(ctx, 540, 52, 23, '#fde047');
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.75)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 + 0.4;
    drawLine(ctx,
      540 + Math.cos(angle) * 40, 52 + Math.sin(angle) * 40,
      540 + Math.cos(angle) * 52, 52 + Math.sin(angle) * 52,
      'rgba(250,204,21,0.75)', 4);
  }
}

function drawSkyBird(ctx, variant) {
  /* Difference 2: the wide-winged bird is gone from the twin sky. */
  if (variant === 1) {
    drawCloud(ctx, 438, 80, 0.5, 'rgba(255,255,255,0.75)');
    return;
  }
  ctx.strokeStyle = '#44403c';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(402, 66);
  ctx.quadraticCurveTo(422, 84, 438, 78);
  ctx.quadraticCurveTo(454, 84, 476, 64);
  ctx.stroke();
  fillEllipse(ctx, 438, 80, 13, 6, '#57534e');
  fillCircle(ctx, 450, 77, 5.5, '#f5f5f4');
  fillTriangle(ctx, 455, 76, 463, 79, 455, 81, '#f59e0b');
  fillTriangle(ctx, 426, 80, 412, 90, 428, 87, '#44403c');
}

function drawFarDunes(ctx) {
  ctx.fillStyle = '#fcd9a0';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(140, 216, 300, 272);
  ctx.quadraticCurveTo(450, 322, 590, 252);
  ctx.lineTo(590, 440);
  ctx.lineTo(0, 440);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f8c877';
  ctx.beginPath();
  ctx.moveTo(0, 344);
  ctx.quadraticCurveTo(180, 282, 360, 330);
  ctx.quadraticCurveTo(500, 366, 590, 330);
  ctx.lineTo(590, 440);
  ctx.lineTo(0, 440);
  ctx.closePath();
  ctx.fill();
  /* Wind-carved crest lines. */
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.4)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const crests = [[30, 320, 150, 292], [330, 312, 470, 336], [70, 392, 210, 372], [400, 404, 540, 388]];
  for (const [x1, y1, x2, y2] of crests) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.min(y1, y2) - 14, x2, y2);
    ctx.stroke();
  }
}

function drawOasisPool(ctx, variant) {
  /* Spring pool, lower left of centre. */
  fillEllipse(ctx, 196, 388, 128, 40, '#f59e0b');
  fillEllipse(ctx, 196, 386, 120, 36, '#22d3ee');
  fillEllipse(ctx, 196, 384, 104, 30, '#06b6d4');
  fillEllipse(ctx, 168, 376, 52, 13, 'rgba(165, 243, 252, 0.75)');
  ctx.strokeStyle = 'rgba(236, 254, 255, 0.8)';
  ctx.lineWidth = 2.6;
  for (const [x, y, w] of [[120, 396, 34], [238, 402, 42], [196, 414, 30]]) {
    ctx.beginPath();
    ctx.arc(x, y, w / 2, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }
  /* Lily pads. */
  drawLilyPad(ctx, 262, 376, 20);
  drawLilyPad(ctx, 128, 404, 16);
  drawLilyPad(ctx, 206, 388, 24);
  /* Difference 6: frog on the big pad, or a pink lotus instead. */
  if (variant === 1) drawLotus(ctx, 206, 378);
  else drawFrog(ctx, 206, 376);
  /* Reeds and grass around the shore. */
  ctx.lineCap = 'round';
  for (const rx of [76, 88, 300, 314]) {
    drawLine(ctx, rx, 392, rx - 5, 350, '#15803d', 4);
    drawLine(ctx, rx + 7, 394, rx + 13, 356, '#22c55e', 4);
    fillEllipse(ctx, rx - 5, 346, 4.5, 10, '#92400e');
  }
  for (const gx of [104, 150, 282]) {
    drawLine(ctx, gx, 416, gx - 6, 398, '#16a34a', 3.4);
    drawLine(ctx, gx + 6, 416, gx + 12, 400, '#22c55e', 3.4);
  }
}

function drawLilyPad(ctx, x, y, r) {
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.42, 0, 0.35, Math.PI * 2 - 0.35);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 83, 45, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + r * 0.7, y - r * 0.22);
  ctx.stroke();
}

function drawFrog(ctx, x, y) {
  fillEllipse(ctx, x, y, 17, 12, '#22c55e');
  fillEllipse(ctx, x, y + 5, 10, 7, '#bbf7d0');
  fillCircle(ctx, x - 9, y - 11, 6.5, '#22c55e');
  fillCircle(ctx, x + 9, y - 11, 6.5, '#22c55e');
  fillCircle(ctx, x - 9, y - 12, 4, '#ffffff');
  fillCircle(ctx, x + 9, y - 12, 4, '#ffffff');
  fillCircle(ctx, x - 9, y - 12, 2.1, '#14532d');
  fillCircle(ctx, x + 9, y - 12, 2.1, '#14532d');
  ctx.strokeStyle = '#14532d';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y - 2, 8, Math.PI * 0.2, Math.PI * 0.8);
  ctx.stroke();
  fillCircle(ctx, x - 14, y + 2, 4, 'rgba(244, 114, 182, 0.65)');
  fillCircle(ctx, x + 14, y + 2, 4, 'rgba(244, 114, 182, 0.65)');
  fillEllipse(ctx, x - 17, y + 9, 9, 5, '#16a34a');
  fillEllipse(ctx, x + 17, y + 9, 9, 5, '#16a34a');
}

function drawLotus(ctx, x, y) {
  for (const [dx, dy, rot] of [[-14, 2, -0.7], [14, 2, 0.7], [-7, -4, -0.35], [7, -4, 0.35], [0, -8, 0]]) {
    fillEllipse(ctx, x + dx, y + dy, 8, 14, '#f9a8d4', rot);
  }
  fillCircle(ctx, x, y + 2, 5.5, '#fde047');
}

function drawPalmTree(ctx, x, groundY, scale, variant) {
  const s = scale;
  groundShadow(ctx, x + 14 * s, groundY + 4, 44 * s);
  /* Curved trunk with ring marks. */
  ctx.strokeStyle = '#92400e';
  ctx.lineCap = 'round';
  ctx.lineWidth = 15 * s;
  ctx.beginPath();
  ctx.moveTo(x, groundY);
  ctx.quadraticCurveTo(x + 6 * s, groundY - 90 * s, x + 26 * s, groundY - 168 * s);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(69, 26, 3, 0.45)';
  ctx.lineWidth = 3 * s;
  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const px = x + 26 * s * t * t + 4 * s * t;
    const py = groundY - 168 * s * t;
    drawLine(ctx, px - 8 * s, py, px + 8 * s, py - 3 * s, 'rgba(69,26,3,0.45)', 3 * s);
  }
  const crownX = x + 28 * s;
  const crownY = groundY - 172 * s;
  /* Fronds fanning out, each a tapered leaf shape. */
  const fronds = [-2.75, -2.25, -1.75, -1.25, -0.75, -0.3, 0.15];
  for (const angle of fronds) {
    const len = 86 * s;
    const tipX = crownX + Math.cos(angle) * len;
    const tipY = crownY + Math.sin(angle) * len * 0.62 + 26 * s;
    ctx.fillStyle = angle % 2 === 0 ? '#15803d' : '#16a34a';
    ctx.beginPath();
    ctx.moveTo(crownX, crownY);
    ctx.quadraticCurveTo(
      crownX + Math.cos(angle) * len * 0.55,
      crownY + Math.sin(angle) * len * 0.5 - 16 * s,
      tipX, tipY);
    ctx.quadraticCurveTo(
      crownX + Math.cos(angle) * len * 0.5,
      crownY + Math.sin(angle) * len * 0.42 + 8 * s,
      crownX, crownY + 7 * s);
    ctx.closePath();
    ctx.fill();
  }
  /* Date cluster under the crown — difference 1: amber becomes plum. */
  const dateColor = variant === 1 ? '#7e22ce' : '#f59e0b';
  const dateDark = variant === 1 ? '#581c87' : '#d97706';
  const cluster = [[-12, 14], [0, 18], [12, 14], [-7, 28], [7, 28], [0, 38]];
  for (const [dx, dy] of cluster) {
    fillCircle(ctx, crownX + dx * s, crownY + dy * s, 8.5 * s, dateColor);
    fillCircle(ctx, crownX + (dx - 2.5) * s, crownY + (dy - 3) * s, 2.6 * s, 'rgba(255,255,255,0.75)');
  }
  fillCircle(ctx, crownX, crownY + 8 * s, 9 * s, dateDark);
}

function drawStripedTent(ctx, variant) {
  const baseY = 356;
  groundShadow(ctx, 488, baseY + 6, 86);
  /* Guy ropes and pegs. */
  drawLine(ctx, 424, 300, 398, 358, '#a16207', 3);
  drawLine(ctx, 552, 300, 576, 358, '#a16207', 3);
  /* Tent body: alternating cream and terracotta gores. */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(418, baseY);
  ctx.lineTo(488, 222);
  ctx.lineTo(558, baseY);
  ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#fff7ed' : '#ea580c';
    ctx.fillRect(414 + i * 21, 218, 21, 142);
  }
  ctx.fillStyle = 'rgba(124, 45, 18, 0.16)';
  ctx.fillRect(510, 218, 52, 142);
  ctx.restore();
  ctx.strokeStyle = '#9a3412';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(418, baseY);
  ctx.lineTo(488, 222);
  ctx.lineTo(558, baseY);
  ctx.stroke();
  /* Open doorway with a dark interior and rolled flap. */
  ctx.fillStyle = '#431407';
  ctx.beginPath();
  ctx.moveTo(462, baseY);
  ctx.lineTo(488, 282);
  ctx.lineTo(514, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c2410c';
  ctx.beginPath();
  ctx.moveTo(488, 282);
  ctx.lineTo(514, baseY);
  ctx.lineTo(498, baseY);
  ctx.quadraticCurveTo(492, 316, 488, 282);
  ctx.fill();
  fillCircle(ctx, 488, 330, 5, '#fbbf24');
  /* Pole and pennant — difference 3: teal flag becomes pink. */
  drawLine(ctx, 488, 224, 488, 182, '#78350f', 4.4);
  ctx.fillStyle = variant === 1 ? '#ec4899' : '#0d9488';
  ctx.beginPath();
  ctx.moveTo(488, 183);
  ctx.quadraticCurveTo(508, 186, 524, 193);
  ctx.quadraticCurveTo(506, 202, 488, 203);
  ctx.closePath();
  ctx.fill();
  /* Carpet and cushions in front. */
  fillRoundRect(ctx, 440, 358, 96, 16, 6, '#be123c');
  fillRoundRect(ctx, 448, 362, 80, 8, 4, '#f59e0b');
  fillRoundRect(ctx, 452, 344, 24, 17, 6, '#7c3aed');
  fillRoundRect(ctx, 502, 344, 24, 17, 6, '#0891b2');
}

function drawRestingCamel(ctx, variant) {
  const x = 322;
  const groundY = 352;
  groundShadow(ctx, x, groundY + 8, 84);
  /* Folded legs tucked under the body. */
  fillEllipse(ctx, x - 44, groundY - 4, 30, 13, '#b45309');
  fillEllipse(ctx, x + 42, groundY - 4, 30, 13, '#b45309');
  fillEllipse(ctx, x - 66, groundY + 2, 15, 8, '#92400e');
  fillEllipse(ctx, x + 64, groundY + 2, 15, 8, '#92400e');
  /* Body and single hump. */
  fillEllipse(ctx, x, groundY - 42, 74, 40, '#d97706');
  fillEllipse(ctx, x - 6, groundY - 78, 34, 30, '#d97706');
  fillEllipse(ctx, x - 10, groundY - 50, 58, 30, '#f59e0b');
  /* Saddle blanket over the hump — difference 4: crimson becomes indigo. */
  const blanket = variant === 1 ? '#4338ca' : '#be123c';
  const blanketTrim = variant === 1 ? '#a5b4fc' : '#fda4af';
  ctx.fillStyle = blanket;
  ctx.beginPath();
  ctx.moveTo(x - 42, groundY - 58);
  ctx.quadraticCurveTo(x - 6, groundY - 104, x + 32, groundY - 58);
  ctx.lineTo(x + 26, groundY - 26);
  ctx.quadraticCurveTo(x - 6, groundY - 40, x - 36, groundY - 26);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = blanketTrim;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 36, groundY - 30);
  ctx.quadraticCurveTo(x - 6, groundY - 44, x + 26, groundY - 30);
  ctx.stroke();
  drawStar(ctx, x - 6, groundY - 66, 13, '#fde68a');
  for (const tx of [-32, -16, 0, 16]) {
    drawLine(ctx, x + tx, groundY - 28, x + tx, groundY - 14, blanketTrim, 3.4);
    fillCircle(ctx, x + tx, groundY - 12, 3.4, '#fde68a');
  }
  /* Long neck rising to a calm head. */
  ctx.strokeStyle = '#d97706';
  ctx.lineCap = 'round';
  ctx.lineWidth = 27;
  ctx.beginPath();
  ctx.moveTo(x + 58, groundY - 56);
  ctx.quadraticCurveTo(x + 88, groundY - 96, x + 84, groundY - 132);
  ctx.stroke();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(x + 62, groundY - 58);
  ctx.quadraticCurveTo(x + 90, groundY - 96, x + 86, groundY - 128);
  ctx.stroke();
  fillEllipse(ctx, x + 98, groundY - 140, 24, 15, '#d97706', 0.25);
  fillEllipse(ctx, x + 114, groundY - 132, 13, 9, '#fbbf24', 0.3);
  fillCircle(ctx, x + 118, groundY - 135, 2.6, '#78350f');
  fillCircle(ctx, x + 92, groundY - 146, 4.4, '#451a03');
  fillCircle(ctx, x + 93.5, groundY - 147.5, 1.5, '#ffffff');
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x + 108, groundY - 128, 8, Math.PI * 0.15, Math.PI * 0.75);
  ctx.stroke();
  fillTriangle(ctx, x + 78, groundY - 150, x + 84, groundY - 164, x + 90, groundY - 150, '#b45309');
  /* Bridle with bells, and a tufted tail. */
  ctx.strokeStyle = '#be123c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 84, groundY - 132);
  ctx.quadraticCurveTo(x + 70, groundY - 96, x + 52, groundY - 66);
  ctx.stroke();
  fillCircle(ctx, x + 72, groundY - 104, 5, '#facc15');
  fillCircle(ctx, x + 62, groundY - 84, 5, '#facc15');
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 72, groundY - 58);
  ctx.quadraticCurveTo(x - 88, groundY - 34, x - 84, groundY - 12);
  ctx.stroke();
  fillEllipse(ctx, x - 84, groundY - 8, 7, 12, '#78350f');
}

function drawCactus(ctx, variant) {
  groundShadow(ctx, 62, 402, 36);
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.roundRect(46, 300, 32, 100, 16);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(16, 330, 18, 44, 9);
  ctx.roundRect(16, 330, 34, 17, 8);
  ctx.roundRect(90, 318, 18, 50, 9);
  ctx.roundRect(74, 351, 34, 17, 8);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20, 83, 45, 0.55)';
  ctx.lineWidth = 2.6;
  for (const x of [55, 62, 69]) drawLine(ctx, x, 308, x, 392, 'rgba(20,83,45,0.5)', 2.6);
  /* Spines as tiny pale ticks. */
  ctx.strokeStyle = '#fef9c3';
  ctx.lineWidth = 2;
  const rand = seededRandom(31337);
  for (let i = 0; i < 22; i++) {
    const x = 50 + rand() * 24;
    const y = 308 + rand() * 84;
    drawLine(ctx, x, y, x + 4, y - 3, '#fef9c3', 2);
  }
  /* Difference 5: crown flower is pink in one, sunny yellow in the twin. */
  const petal = variant === 1 ? '#facc15' : '#ec4899';
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3;
    fillEllipse(ctx, 62 + Math.cos(angle) * 10, 296 + Math.sin(angle) * 7, 8, 5.5, petal, angle);
  }
  fillCircle(ctx, 62, 296, 6, '#fff7ed');
  fillCircle(ctx, 62, 296, 3, '#f59e0b');
  /* Small barrel cactus beside it. */
  fillEllipse(ctx, 116, 392, 17, 15, '#16a34a');
  ctx.strokeStyle = 'rgba(20,83,45,0.55)';
  for (const dx of [-8, 0, 8]) {
    ctx.beginPath();
    ctx.ellipse(116, 392, Math.abs(dx) + 3, 14, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  fillCircle(ctx, 116, 378, 5, '#f472b6');
}

function drawClayPots(ctx, variant) {
  drawClayPot(ctx, 470, 398, 1.0, '#c2410c');
  drawClayPot(ctx, 552, 402, 0.82, '#9a3412');
  /* Difference 7: the middle pot is missing from the twin. */
  if (variant === 0) drawClayPot(ctx, 514, 390, 1.12, '#ea580c');
  else {
    fillEllipse(ctx, 514, 404, 24, 6, 'rgba(146, 64, 14, 0.35)');
    drawLine(ctx, 500, 402, 492, 386, '#16a34a', 3.4);
    drawLine(ctx, 514, 402, 514, 384, '#22c55e', 3.4);
    drawLine(ctx, 528, 402, 536, 388, '#16a34a', 3.4);
  }
}

function drawClayPot(ctx, x, baseY, scale, color) {
  const s = scale;
  groundShadow(ctx, x, baseY + 3, 24 * s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, baseY - 34 * s);
  ctx.quadraticCurveTo(x - 24 * s, baseY - 16 * s, x - 17 * s, baseY - 2 * s);
  ctx.quadraticCurveTo(x, baseY + 4 * s, x + 17 * s, baseY - 2 * s);
  ctx.quadraticCurveTo(x + 24 * s, baseY - 16 * s, x + 13 * s, baseY - 34 * s);
  ctx.closePath();
  ctx.fill();
  fillRoundRect(ctx, x - 16 * s, baseY - 42 * s, 32 * s, 10 * s, 4 * s, color);
  fillEllipse(ctx, x, baseY - 42 * s, 13 * s, 4 * s, '#431407');
  ctx.strokeStyle = 'rgba(255, 237, 213, 0.85)';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x - 19 * s, baseY - 20 * s);
  ctx.quadraticCurveTo(x, baseY - 12 * s, x + 19 * s, baseY - 20 * s);
  ctx.stroke();
  drawStar(ctx, x, baseY - 26 * s, 6 * s, '#ffedd5');
}

function drawOasisForeground(ctx) {
  /* Scattered pebbles, dry tufts and a winding footprint trail. */
  const rand = seededRandom(60606);
  for (let i = 0; i < 26; i++) {
    const x = 14 + rand() * 562;
    const y = 404 + rand() * 30;
    fillEllipse(ctx, x, y, 3 + rand() * 6, 2 + rand() * 3, rand() > 0.5 ? '#d97706' : '#b45309');
  }
  ctx.lineCap = 'round';
  for (const gx of [356, 404, 150, 560]) {
    drawLine(ctx, gx, 428, gx - 7, 410, '#a16207', 3.2);
    drawLine(ctx, gx + 5, 428, gx + 6, 408, '#ca8a04', 3.2);
    drawLine(ctx, gx + 10, 428, gx + 17, 412, '#a16207', 3.2);
  }
  ctx.fillStyle = 'rgba(146, 64, 14, 0.4)';
  const prints = [[330, 424], [356, 414], [382, 422], [408, 412]];
  for (const [x, y] of prints) fillEllipse(ctx, x, y, 8, 4.4, 'rgba(146,64,14,0.4)', 0.5);
}
