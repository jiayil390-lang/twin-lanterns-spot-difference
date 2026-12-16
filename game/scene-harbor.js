'use strict';
/* Scene 1 — Harbor Dawn (easy, 6 differences).
   variant 0 paints the original, variant 1 the twin; only the six
   listed spots change between them. */
const HARBOR_SCENE = {
  id: 'harbor',
  title: 'Harbor Dawn',
  subtitle: 'Easy · 6 differences',
  icon: '⚓',
  accent: '#f59e0b',
  differences: [
    { id: 'lighthouse-flag', x: 104, y: 40, r: 38, label: 'the lighthouse flag changed colour' },
    { id: 'sail-emblem', x: 340, y: 204, r: 40, label: 'the sail emblem is a different shape' },
    { id: 'missing-gull', x: 462, y: 74, r: 40, label: 'one gull flew away' },
    { id: 'buoy-stripes', x: 158, y: 356, r: 38, label: 'the buoy was repainted' },
    { id: 'cottage-window', x: 498, y: 292, r: 40, label: 'the cottage window went dark' },
    { id: 'dock-crab', x: 262, y: 398, r: 40, label: 'the crab became a starfish' },
  ],
  draw: drawHarborScene,
};

function drawHarborScene(ctx, variant) {
  paintSky(ctx, [[0, '#7dd3fc'], [0.42, '#fbcfe8'], [0.72, '#fed7aa'], [1, '#ffedd5']], 300);
  drawHarborSunAndClouds(ctx);
  drawHarborHills(ctx);
  drawHarborSea(ctx);
  drawLighthouse(ctx, variant);
  drawHarborCottage(ctx, variant);
  drawSailboat(ctx, 322, 268, 1.0, variant);
  drawSailboat(ctx, 442, 292, 0.55, 0);
  drawHarborGulls(ctx, variant);
  drawHarborDock(ctx, variant);
}

function drawHarborSunAndClouds(ctx) {
  const glow = ctx.createRadialGradient(300, 238, 8, 300, 238, 130);
  glow.addColorStop(0, 'rgba(255, 214, 120, 0.95)');
  glow.addColorStop(1, 'rgba(255, 214, 120, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(150, 100, 300, 200);
  fillCircle(ctx, 300, 238, 34, '#fbbf24');
  fillCircle(ctx, 300, 238, 27, '#fde68a');
  drawCloud(ctx, 150, 62, 0.9, 'rgba(255,255,255,0.92)');
  drawCloud(ctx, 505, 48, 0.75, 'rgba(255,255,255,0.85)');
  drawCloud(ctx, 392, 108, 0.6, 'rgba(255,241,242,0.8)');
  drawCloud(ctx, 70, 138, 0.55, 'rgba(255,255,255,0.7)');
}

function drawHarborHills(ctx) {
  ctx.fillStyle = '#8b7bb8';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(120, 232, 250, 286);
  ctx.quadraticCurveTo(360, 322, 470, 272);
  ctx.quadraticCurveTo(540, 244, 590, 278);
  ctx.lineTo(590, 300);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6d5ba6';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(90, 262, 190, 296);
  ctx.quadraticCurveTo(430, 330, 590, 292);
  ctx.lineTo(590, 300);
  ctx.closePath();
  ctx.fill();
}

function drawHarborSea(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 296, SCENE_H, [[0, '#38bdf8'], [0.5, '#0284c7'], [1, '#075985']]);
  ctx.fillRect(0, 296, SCENE_W, SCENE_H - 296);
  /* Sun glitter path down the middle of the water. */
  const rand = seededRandom(4242);
  for (let i = 0; i < 46; i++) {
    const y = 304 + rand() * 96;
    const spread = 14 + (y - 300) * 0.55;
    const x = 300 + (rand() - 0.5) * 2 * spread;
    const w = 8 + rand() * 26;
    ctx.fillStyle = `rgba(253, 224, 130, ${0.35 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y, w, 3.2, 2);
    ctx.fill();
  }
  /* Gentle wave strokes everywhere else. */
  const waves = seededRandom(777);
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const x = 12 + waves() * 566;
    const y = 308 + waves() * 104;
    const w = 14 + waves() * 22;
    ctx.beginPath();
    ctx.arc(x, y, w / 2, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }
}

function drawLighthouse(ctx, variant) {
  /* Rocky point. */
  ctx.fillStyle = '#57534e';
  ctx.beginPath();
  ctx.moveTo(28, 372);
  ctx.quadraticCurveTo(52, 316, 96, 312);
  ctx.quadraticCurveTo(140, 316, 158, 372);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#78716c';
  ctx.beginPath();
  ctx.moveTo(48, 368);
  ctx.quadraticCurveTo(70, 330, 98, 328);
  ctx.quadraticCurveTo(126, 330, 140, 368);
  ctx.closePath();
  ctx.fill();
  /* Tapered tower with coral bands. */
  const tower = [[72, 318], [80, 118], [112, 118], [120, 318]];
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tower[0][0], tower[0][1]);
  for (const [x, y] of tower.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#fff7ed';
  ctx.fillRect(66, 112, 60, 212);
  ctx.fillStyle = '#e11d48';
  ctx.fillRect(66, 150, 60, 34);
  ctx.fillRect(66, 216, 60, 36);
  ctx.fillRect(66, 284, 60, 40);
  ctx.fillStyle = 'rgba(120, 53, 15, 0.14)';
  ctx.fillRect(104, 112, 18, 212);
  ctx.restore();
  ctx.strokeStyle = 'rgba(69, 26, 3, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(72, 318); ctx.lineTo(80, 118); ctx.lineTo(112, 118); ctx.lineTo(120, 318);
  ctx.stroke();
  /* Door and two windows. */
  fillRoundRect(ctx, 88, 276, 17, 42, 8, '#7c2d12');
  fillCircle(ctx, 101, 298, 2.4, '#fbbf24');
  fillRoundRect(ctx, 89, 196, 14, 18, 6, '#164e63');
  fillRoundRect(ctx, 89, 132, 14, 16, 6, '#164e63');
  /* Lamp room, gallery and roof. */
  fillRoundRect(ctx, 74, 104, 44, 8, 3, '#334155');
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(82, 80, 28, 25);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(82, 80, 28, 25);
  drawLine(ctx, 96, 80, 96, 105, '#334155', 3);
  fillCircle(ctx, 96, 92, 7, '#f59e0b');
  fillTriangle(ctx, 72, 80, 120, 80, 96, 52, '#be123c');
  /* Flag on the spire — difference 1: coral red becomes violet. */
  drawLine(ctx, 96, 54, 96, 26, '#334155', 3);
  ctx.fillStyle = variant === 1 ? '#7c3aed' : '#e11d48';
  ctx.beginPath();
  ctx.moveTo(96, 27);
  ctx.quadraticCurveTo(112, 30, 124, 34);
  ctx.quadraticCurveTo(110, 42, 96, 44);
  ctx.closePath();
  ctx.fill();
}

function drawHarborCottage(ctx, variant) {
  groundShadow(ctx, 500, 352, 62);
  fillRoundRect(ctx, 452, 262, 96, 88, 6, '#fff7ed');
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(452, 262, 96, 88);
  /* Roof and chimney. */
  fillTriangle(ctx, 440, 266, 560, 266, 500, 214, '#9a3412');
  fillTriangle(ctx, 452, 266, 548, 266, 500, 224, '#c2410c');
  fillRoundRect(ctx, 522, 222, 16, 30, 3, '#78716c');
  drawCloud(ctx, 534, 204, 0.32, 'rgba(255,255,255,0.75)');
  drawCloud(ctx, 548, 186, 0.24, 'rgba(255,255,255,0.55)');
  /* Door, step and flower boxes. */
  fillRoundRect(ctx, 462, 300, 24, 50, 9, '#0f766e');
  fillCircle(ctx, 480, 326, 2.6, '#fbbf24');
  fillRoundRect(ctx, 456, 348, 36, 7, 3, '#a8a29e');
  /* Round attic window. */
  fillCircle(ctx, 500, 248, 11, '#164e63');
  strokeCircle(ctx, 500, 248, 11, '#fff7ed', 3.5);
  drawLine(ctx, 489, 248, 511, 248, '#fff7ed', 2.4);
  /* Main window — difference 5: warm lamplight becomes dark glass. */
  fillRoundRect(ctx, 498, 272, 40, 40, 5, variant === 1 ? '#1e3a5f' : '#fde68a');
  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 3.4;
  ctx.strokeRect(498, 272, 40, 40);
  drawLine(ctx, 518, 272, 518, 312, '#7c2d12', 3);
  drawLine(ctx, 498, 292, 538, 292, '#7c2d12', 3);
  if (variant === 0) {
    fillCircle(ctx, 508, 284, 5, '#f59e0b');
    fillCircle(ctx, 528, 300, 4, '#f59e0b');
  } else {
    drawLine(ctx, 503, 307, 514, 278, 'rgba(186,230,253,0.7)', 3);
    drawLine(ctx, 522, 307, 532, 282, 'rgba(186,230,253,0.5)', 3);
  }
  fillRoundRect(ctx, 494, 312, 48, 11, 4, '#9a3412');
  for (const fx of [502, 514, 526, 536]) {
    fillCircle(ctx, fx, 310, 5, '#ec4899');
    fillCircle(ctx, fx, 310, 2, '#fef08a');
  }
  /* Path stones and grass tufts. */
  fillEllipse(ctx, 474, 368, 15, 5, '#d6d3d1');
  fillEllipse(ctx, 466, 384, 18, 6, '#d6d3d1');
  ctx.strokeStyle = '#16a34a';
  ctx.lineWidth = 2.6;
  for (const gx of [448, 492, 544, 556]) {
    drawLine(ctx, gx, 354, gx - 4, 340, '#16a34a', 2.6);
    drawLine(ctx, gx + 5, 354, gx + 9, 341, '#22c55e', 2.6);
  }
}

function drawSailboat(ctx, cx, waterY, scale, variant) {
  const s = scale;
  /* Hull. */
  ctx.fillStyle = '#9a3412';
  ctx.beginPath();
  ctx.moveTo(cx - 52 * s, waterY);
  ctx.lineTo(cx + 52 * s, waterY);
  ctx.quadraticCurveTo(cx + 38 * s, waterY + 24 * s, cx, waterY + 26 * s);
  ctx.quadraticCurveTo(cx - 38 * s, waterY + 24 * s, cx - 52 * s, waterY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c2410c';
  ctx.fillRect(cx - 52 * s, waterY, 104 * s, 7 * s);
  fillCircle(ctx, cx - 24 * s, waterY + 15 * s, 5 * s, '#fef3c7');
  fillCircle(ctx, cx + 2 * s, waterY + 16 * s, 5 * s, '#fef3c7');
  fillCircle(ctx, cx + 27 * s, waterY + 15 * s, 5 * s, '#fef3c7');
  /* Mast and sails. */
  drawLine(ctx, cx, waterY, cx, waterY - 118 * s, '#78350f', 4.4 * s);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx + 4 * s, waterY - 114 * s);
  ctx.quadraticCurveTo(cx + 52 * s, waterY - 62 * s, cx + 46 * s, waterY - 8 * s);
  ctx.lineTo(cx + 4 * s, waterY - 8 * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(100, 116, 139, 0.45)';
  ctx.lineWidth = 2 * s;
  ctx.stroke();
  ctx.fillStyle = '#ffe4e6';
  ctx.beginPath();
  ctx.moveTo(cx - 4 * s, waterY - 104 * s);
  ctx.quadraticCurveTo(cx - 44 * s, waterY - 58 * s, cx - 38 * s, waterY - 8 * s);
  ctx.lineTo(cx - 4 * s, waterY - 8 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  /* Emblem on the big sail — difference 2: star becomes a heart. */
  if (variant === 1) {
    drawHeart(ctx, cx + 22 * s, waterY - 62 * s, 15 * s, '#e11d48');
  } else {
    drawStar(ctx, cx + 22 * s, waterY - 62 * s, 16 * s, '#f59e0b');
  }
  /* Pennant and wake. */
  ctx.fillStyle = '#0ea5e9';
  ctx.beginPath();
  ctx.moveTo(cx, waterY - 118 * s);
  ctx.lineTo(cx + 24 * s, waterY - 111 * s);
  ctx.lineTo(cx, waterY - 104 * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.arc(cx, waterY + 30 * s, 58 * s, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
}

function drawHeart(ctx, x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.85);
  ctx.bezierCurveTo(x - size * 1.25, y, x - size * 0.72, y - size * 0.95, x, y - size * 0.32);
  ctx.bezierCurveTo(x + size * 0.72, y - size * 0.95, x + size * 1.25, y, x, y + size * 0.85);
  ctx.fill();
}

function drawHarborGulls(ctx, variant) {
  drawGull(ctx, 208, 84, 1.0);
  drawGull(ctx, 258, 58, 0.8);
  drawGull(ctx, 540, 128, 0.85);
  /* Difference 3: this gull is gone from the twin. */
  if (variant === 0) drawGull(ctx, 462, 74, 1.05);
}

function drawGull(ctx, x, y, scale) {
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3.2 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 13 * scale, y, 13 * scale, Math.PI * 1.15, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 13 * scale, y, 13 * scale, Math.PI * 1.08, Math.PI * 1.85);
  ctx.stroke();
  fillEllipse(ctx, x, y + 2 * scale, 8 * scale, 4.5 * scale, '#f8fafc');
  fillCircle(ctx, x + 8 * scale, y - 1 * scale, 4 * scale, '#f8fafc');
  fillTriangle(ctx, x + 11 * scale, y - 2 * scale, x + 18 * scale, y, x + 11 * scale, y + 2 * scale, '#f59e0b');
}

function drawHarborDock(ctx, variant) {
  /* Foreground planks along the bottom edge. */
  ctx.fillStyle = '#92400e';
  ctx.fillRect(0, 402, SCENE_W, 38);
  ctx.fillStyle = '#b45309';
  ctx.fillRect(0, 402, SCENE_W, 9);
  ctx.strokeStyle = 'rgba(69, 26, 3, 0.55)';
  ctx.lineWidth = 2.4;
  for (let x = 42; x < SCENE_W; x += 58) drawLine(ctx, x, 404, x - 8, 440, 'rgba(69,26,3,0.55)', 2.4);
  drawLine(ctx, 0, 421, SCENE_W, 421, 'rgba(69,26,3,0.4)', 2);
  /* Mooring posts with rope. */
  for (const px of [196, 392]) {
    fillRoundRect(ctx, px, 376, 13, 42, 5, '#78350f');
    fillEllipse(ctx, px + 6, 377, 8, 4, '#a16207');
  }
  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(202, 388);
  ctx.quadraticCurveTo(296, 410, 398, 388);
  ctx.stroke();
  /* Crates and a barrel on the right. */
  fillRoundRect(ctx, 452, 368, 42, 36, 4, '#d97706');
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 3;
  ctx.strokeRect(452, 368, 42, 36);
  drawLine(ctx, 452, 368, 494, 404, '#92400e', 3);
  drawLine(ctx, 494, 368, 452, 404, '#92400e', 3);
  fillRoundRect(ctx, 500, 356, 34, 48, 12, '#0f766e');
  ctx.fillStyle = '#115e59';
  ctx.fillRect(500, 368, 34, 6);
  ctx.fillRect(500, 390, 34, 6);
  /* Buoy bobbing left of the dock — difference 4: red becomes teal. */
  const buoyMain = variant === 1 ? '#0d9488' : '#dc2626';
  fillEllipse(ctx, 158, 382, 30, 7, 'rgba(224,242,254,0.65)');
  ctx.fillStyle = buoyMain;
  ctx.beginPath();
  ctx.moveTo(140, 378);
  ctx.quadraticCurveTo(144, 338, 158, 330);
  ctx.quadraticCurveTo(172, 338, 176, 378);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(143, 352, 30, 11);
  fillCircle(ctx, 158, 328, 7, buoyMain);
  fillCircle(ctx, 158, 328, 3, '#fef08a');
  /* Difference 6: a crab on the planks becomes a starfish. */
  if (variant === 1) drawStarfish(ctx, 262, 400, 21, '#f97316');
  else drawCrab(ctx, 262, 400);
}

function drawCrab(ctx, x, y) {
  ctx.strokeStyle = '#c2410c';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x + side * 16, y + 2 + i * 4);
      ctx.quadraticCurveTo(x + side * 30, y - 2 + i * 6, x + side * 34, y + 10 + i * 4);
      ctx.stroke();
    }
    drawLine(ctx, x + side * 12, y - 6, x + side * 26, y - 18, '#c2410c', 5);
    fillCircle(ctx, x + side * 30, y - 21, 9, '#ea580c');
    fillTriangle(ctx, x + side * 30, y - 21, x + side * 40, y - 27, x + side * 38, y - 15, '#fff7ed');
  }
  fillEllipse(ctx, x, y, 21, 14, '#f97316');
  fillEllipse(ctx, x, y - 4, 15, 9, '#fb923c');
  drawLine(ctx, x - 6, y - 12, x - 7, y - 20, '#c2410c', 3);
  drawLine(ctx, x + 6, y - 12, x + 7, y - 20, '#c2410c', 3);
  fillCircle(ctx, x - 7, y - 21, 4, '#ffffff');
  fillCircle(ctx, x + 7, y - 21, 4, '#ffffff');
  fillCircle(ctx, x - 7, y - 21, 2, '#1f2937');
  fillCircle(ctx, x + 7, y - 21, 2, '#1f2937');
}

function drawStarfish(ctx, x, y, r, color) {
  drawStar(ctx, x, y, r, color, -Math.PI / 2);
  fillCircle(ctx, x, y, 4.5, '#ffedd5');
  for (let i = 0; i < 5; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    fillCircle(ctx, x + Math.cos(angle) * r * 0.55, y + Math.sin(angle) * r * 0.55, 2.6, '#ffedd5');
  }
}
