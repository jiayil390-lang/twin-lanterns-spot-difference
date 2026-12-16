'use strict';
/* Scene 2 — Mountain Observatory (medium, 6 differences).
   A snowy night peak, a domed telescope house and a keeper's cabin. */
const OBSERVATORY_SCENE = {
  id: 'observatory',
  title: 'Mountain Observatory',
  subtitle: 'Medium · 6 differences',
  icon: '🔭',
  accent: '#818cf8',
  differences: [
    { id: 'moon-phase', x: 508, y: 66, r: 42, label: 'the moon changed phase' },
    { id: 'constellation-star', x: 132, y: 92, r: 42, label: 'a constellation star went out' },
    { id: 'telescope-lens', x: 284, y: 134, r: 44, label: 'the telescope lens glows a new colour' },
    { id: 'pine-owl', x: 100, y: 280, r: 40, label: 'the owl became a little bluebird' },
    { id: 'cabin-lantern', x: 470, y: 318, r: 38, label: 'the cabin lantern changed colour' },
    { id: 'signpost-arrow', x: 196, y: 378, r: 42, label: 'the signpost points the other way' },
  ],
  draw: drawObservatoryScene,
};

function drawObservatoryScene(ctx, variant) {
  paintSky(ctx, [[0, '#0b1026'], [0.55, '#1e1b4b'], [0.82, '#312e81'], [1, '#4338ca']], 330);
  drawNightStars(ctx, variant);
  drawRingedPlanet(ctx);
  drawMoon(ctx, variant);
  drawSnowyPeaks(ctx);
  drawObservatoryDome(ctx, variant);
  drawKeeperCabin(ctx, variant);
  drawSnowGround(ctx);
  drawPineForest(ctx, variant);
  drawTrailSignpost(ctx, variant);
}

function drawNightStars(ctx, variant) {
  const rand = seededRandom(20261216);
  for (let i = 0; i < 130; i++) {
    const x = rand() * SCENE_W;
    const y = rand() * 270;
    const r = 0.8 + rand() * 1.7;
    ctx.fillStyle = `rgba(255, 255, 240, ${0.35 + rand() * 0.6})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  /* Milky-way band of faint sparkles. */
  scatterSparkles(ctx, 5150, 60, { x: 180, y: 6, w: 330, h: 150 }, 'rgba(199, 210, 254, 0.5)', 2.4);
  /* A seven-star ladle constellation, upper left. */
  const ladle = [[62, 118], [92, 104], [122, 92], [150, 78], [176, 84], [186, 108], [160, 116]];
  ctx.strokeStyle = 'rgba(165, 180, 252, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ladle.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.closePath();
  ctx.stroke();
  ladle.forEach(([x, y], i) => {
    /* Difference 2: the third star is dark in the twin. */
    if (variant === 1 && i === 2) {
      strokeCircle(ctx, x, y, 5, 'rgba(148, 163, 184, 0.55)', 2);
    } else {
      drawStar(ctx, x, y, 8, '#fef9c3');
      fillCircle(ctx, x, y, 2.6, '#ffffff');
    }
  });
}

function drawRingedPlanet(ctx) {
  ctx.save();
  ctx.translate(392, 74);
  ctx.rotate(-0.32);
  ctx.strokeStyle = 'rgba(253, 224, 171, 0.9)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 44, 13, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  fillCircle(ctx, 392, 74, 21, '#fbbf24');
  ctx.save();
  ctx.beginPath();
  ctx.arc(392, 74, 21, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(368, 66, 48, 7);
  ctx.fillStyle = '#fde68a';
  ctx.fillRect(368, 80, 48, 6);
  ctx.restore();
  ctx.save();
  ctx.translate(392, 74);
  ctx.rotate(-0.32);
  ctx.strokeStyle = '#fde68a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 44, 13, 0, Math.PI * 0.08, Math.PI * 0.92);
  ctx.stroke();
  ctx.restore();
}

function drawMoon(ctx, variant) {
  const glow = ctx.createRadialGradient(508, 66, 6, 508, 66, 84);
  glow.addColorStop(0, 'rgba(254, 249, 195, 0.55)');
  glow.addColorStop(1, 'rgba(254, 249, 195, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(414, 0, 176, 160);
  fillCircle(ctx, 508, 66, 31, '#fef9c3');
  fillCircle(ctx, 496, 56, 6, '#fde68a');
  fillCircle(ctx, 518, 78, 8, '#fde68a');
  fillCircle(ctx, 522, 50, 4.5, '#fde68a');
  /* Difference 1: the twin moon is a crescent. */
  if (variant === 1) fillCircle(ctx, 527, 58, 27, '#141338');
}

function drawSnowyPeaks(ctx) {
  const peaks = [
    { x: -30, top: 196, w: 250, color: '#3730a3' },
    { x: 150, top: 158, w: 290, color: '#4338ca' },
    { x: 380, top: 188, w: 260, color: '#3730a3' },
  ];
  for (const peak of peaks) {
    ctx.fillStyle = peak.color;
    ctx.beginPath();
    ctx.moveTo(peak.x, 336);
    ctx.lineTo(peak.x + peak.w / 2, peak.top);
    ctx.lineTo(peak.x + peak.w, 336);
    ctx.closePath();
    ctx.fill();
    /* Snow cap with a wavy lower edge. */
    const cx = peak.x + peak.w / 2;
    ctx.fillStyle = '#eef2ff';
    ctx.beginPath();
    ctx.moveTo(cx - 34, peak.top + 46);
    ctx.lineTo(cx, peak.top);
    ctx.lineTo(cx + 34, peak.top + 46);
    ctx.quadraticCurveTo(cx + 18, peak.top + 34, cx + 6, peak.top + 48);
    ctx.quadraticCurveTo(cx - 8, peak.top + 60, cx - 18, peak.top + 42);
    ctx.quadraticCurveTo(cx - 27, peak.top + 52, cx - 34, peak.top + 46);
    ctx.closePath();
    ctx.fill();
  }
}

function drawObservatoryDome(ctx, variant) {
  /* Stone drum building. */
  fillRoundRect(ctx, 238, 252, 168, 104, 8, '#c7d2fe');
  ctx.fillStyle = '#a5b4fc';
  ctx.fillRect(238, 252, 168, 14);
  ctx.strokeStyle = 'rgba(49, 46, 129, 0.35)';
  ctx.lineWidth = 2;
  for (const y of [292, 318, 344]) drawLine(ctx, 242, y, 402, y, 'rgba(49,46,129,0.28)', 2);
  for (const x of [278, 322, 366]) drawLine(ctx, x, 268, x, 352, 'rgba(49,46,129,0.2)', 2);
  /* Arched door and lit windows. */
  fillRoundRect(ctx, 306, 300, 34, 56, 15, '#312e81');
  fillCircle(ctx, 332, 330, 3, '#fbbf24');
  for (const wx of [258, 362]) {
    fillRoundRect(ctx, wx, 284, 26, 34, 12, '#fde68a');
    ctx.strokeStyle = '#312e81';
    ctx.lineWidth = 3;
    ctx.strokeRect(wx, 284, 26, 34);
    drawLine(ctx, wx + 13, 284, wx + 13, 318, '#312e81', 2.4);
  }
  /* The great dome with panel seams. */
  ctx.fillStyle = '#e0e7ff';
  ctx.beginPath();
  ctx.arc(322, 254, 88, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(322, 254, 88, Math.PI, 0);
  ctx.clip();
  ctx.fillStyle = 'rgba(99, 102, 241, 0.28)';
  ctx.fillRect(356, 160, 56, 96);
  ctx.strokeStyle = 'rgba(67, 56, 202, 0.4)';
  ctx.lineWidth = 2.4;
  for (const offset of [-58, -30, 30, 58]) {
    ctx.beginPath();
    ctx.ellipse(322, 254, Math.abs(offset), 88, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.ellipse(322, 254, 88, 34, 0, Math.PI, Math.PI * 2);
  ctx.stroke();
  /* Open slit the telescope looks through. */
  ctx.fillStyle = '#171233';
  ctx.beginPath();
  ctx.moveTo(306, 254);
  ctx.quadraticCurveTo(306, 182, 330, 168);
  ctx.lineTo(352, 176);
  ctx.quadraticCurveTo(334, 200, 336, 254);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#4338ca';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.arc(322, 254, 88, Math.PI, 0);
  ctx.stroke();
  drawTelescope(ctx, variant);
  /* Snow lip along the dome base. */
  fillEllipse(ctx, 322, 256, 92, 10, '#ffffff');
}

function drawTelescope(ctx, variant) {
  /* Tube angled up through the slit. */
  ctx.save();
  ctx.translate(322, 196);
  ctx.rotate(-0.62);
  fillRoundRect(ctx, -13, -86, 26, 96, 9, '#b45309');
  ctx.fillStyle = '#92400e';
  ctx.fillRect(-13, -60, 26, 9);
  ctx.fillRect(-13, -28, 26, 9);
  fillRoundRect(ctx, -16, -96, 32, 16, 6, '#78350f');
  /* Difference 3: lens glass is cyan in one, magenta in the twin. */
  fillEllipse(ctx, 0, -88, 12, 6, variant === 1 ? '#f0abfc' : '#67e8f9');
  fillEllipse(ctx, -3, -90, 5, 2.6, '#ffffff');
  fillRoundRect(ctx, -6, 8, 12, 22, 4, '#334155');
  ctx.restore();
  /* Mount pier inside the slit shadow. */
  fillTriangle(ctx, 308, 254, 338, 254, 323, 216, '#475569');
}

function drawKeeperCabin(ctx, variant) {
  groundShadow(ctx, 500, 360, 66);
  fillRoundRect(ctx, 446, 282, 108, 76, 6, '#92400e');
  ctx.strokeStyle = 'rgba(69, 26, 3, 0.5)';
  ctx.lineWidth = 2.4;
  for (const y of [300, 318, 336]) drawLine(ctx, 448, y, 552, y, 'rgba(69,26,3,0.45)', 2.4);
  /* Snowy gable roof. */
  fillTriangle(ctx, 434, 286, 566, 286, 500, 232, '#78350f');
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(434, 286);
  ctx.lineTo(500, 232);
  ctx.lineTo(566, 286);
  ctx.lineTo(548, 286);
  ctx.lineTo(500, 248);
  ctx.lineTo(452, 286);
  ctx.closePath();
  ctx.fill();
  /* Chimney with curling smoke. */
  fillRoundRect(ctx, 526, 226, 17, 34, 3, '#78716c');
  fillEllipse(ctx, 534, 224, 13, 5, '#ffffff');
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(534, 216);
  ctx.bezierCurveTo(520, 198, 548, 188, 536, 168);
  ctx.stroke();
  drawCloud(ctx, 538, 158, 0.3, 'rgba(226,232,240,0.8)');
  /* Door, window, wood pile. */
  fillRoundRect(ctx, 488, 306, 28, 52, 12, '#451a03');
  fillCircle(ctx, 508, 333, 2.8, '#fbbf24');
  fillRoundRect(ctx, 456, 300, 24, 24, 4, '#fde68a');
  ctx.strokeStyle = '#451a03';
  ctx.lineWidth = 3;
  ctx.strokeRect(456, 300, 24, 24);
  drawLine(ctx, 468, 300, 468, 324, '#451a03', 2.2);
  for (let i = 0; i < 3; i++) {
    fillCircle(ctx, 532 + (i % 2) * 15, 348 - Math.floor(i / 2) * 14, 8, '#b45309');
    strokeCircle(ctx, 532 + (i % 2) * 15, 348 - Math.floor(i / 2) * 14, 4.5, '#92400e', 2);
  }
  fillCircle(ctx, 540, 334, 8, '#d97706');
  /* Difference 5: the porch lantern burns amber, then green. */
  drawLine(ctx, 470, 292, 470, 304, '#1f2937', 3);
  const lanternColor = variant === 1 ? '#4ade80' : '#fbbf24';
  const halo = ctx.createRadialGradient(470, 318, 3, 470, 318, 34);
  halo.addColorStop(0, variant === 1 ? 'rgba(74, 222, 128, 0.65)' : 'rgba(251, 191, 36, 0.65)');
  halo.addColorStop(1, 'rgba(251, 191, 36, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(432, 280, 76, 76);
  fillRoundRect(ctx, 459, 304, 22, 28, 6, lanternColor);
  ctx.strokeStyle = '#1f2937';
  ctx.lineWidth = 3;
  ctx.strokeRect(459, 304, 22, 28);
  drawLine(ctx, 470, 304, 470, 332, '#1f2937', 2.4);
  fillCircle(ctx, 470, 318, 4.5, '#fffbeb');
}

function drawSnowGround(ctx) {
  ctx.fillStyle = verticalGradient(ctx, 336, SCENE_H, [[0, '#eef2ff'], [1, '#c7d2fe']]);
  ctx.beginPath();
  ctx.moveTo(0, 352);
  ctx.quadraticCurveTo(150, 330, 300, 348);
  ctx.quadraticCurveTo(450, 364, 590, 344);
  ctx.lineTo(590, 440);
  ctx.lineTo(0, 440);
  ctx.closePath();
  ctx.fill();
  /* Packed-snow path from the signpost to the dome door. */
  ctx.fillStyle = 'rgba(165, 180, 252, 0.55)';
  ctx.beginPath();
  ctx.moveTo(196, 440);
  ctx.quadraticCurveTo(240, 396, 306, 360);
  ctx.lineTo(340, 360);
  ctx.quadraticCurveTo(286, 400, 262, 440);
  ctx.closePath();
  ctx.fill();
  /* Sparkle and drift shadows. */
  scatterSparkles(ctx, 909, 42, { x: 8, y: 356, w: 574, h: 76 }, 'rgba(255,255,255,0.9)', 2.6);
  fillEllipse(ctx, 96, 404, 62, 10, 'rgba(129, 140, 248, 0.3)');
  fillEllipse(ctx, 486, 414, 76, 11, 'rgba(129, 140, 248, 0.3)');
  /* Footprints along the path. */
  ctx.fillStyle = 'rgba(99, 102, 241, 0.4)';
  const steps = [[238, 424], [258, 408], [278, 394], [298, 380]];
  for (const [x, y] of steps) {
    fillEllipse(ctx, x, y, 6, 3.4, 'rgba(99,102,241,0.4)', 0.6);
    fillEllipse(ctx, x + 13, y - 4, 6, 3.4, 'rgba(99,102,241,0.4)', 0.6);
  }
}

function drawPineTree(ctx, x, groundY, scale) {
  const s = scale;
  fillRoundRect(ctx, x - 5 * s, groundY - 26 * s, 10 * s, 28 * s, 3, '#78350f');
  const tiers = [
    { y: groundY - 24 * s, w: 74 * s, h: 52 * s },
    { y: groundY - 62 * s, w: 58 * s, h: 48 * s },
    { y: groundY - 96 * s, w: 40 * s, h: 44 * s },
  ];
  for (const tier of tiers) {
    fillTriangle(ctx, x - tier.w / 2, tier.y, x + tier.w / 2, tier.y, x, tier.y - tier.h, '#14532d');
    fillTriangle(ctx, x - tier.w / 4, tier.y - tier.h * 0.52, x + tier.w / 4, tier.y - tier.h * 0.52, x, tier.y - tier.h, '#166534');
    /* Snow resting on each tier's shoulders. */
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 4.4 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - tier.w * 0.34, tier.y - tier.h * 0.3);
    ctx.quadraticCurveTo(x, tier.y - tier.h * 0.52, x + tier.w * 0.34, tier.y - tier.h * 0.3);
    ctx.stroke();
  }
  drawStar(ctx, x, groundY - 142 * s, 7 * s, '#fde68a');
}

function drawPineForest(ctx, variant) {
  drawPineTree(ctx, 40, 372, 0.78);
  drawPineTree(ctx, 140, 384, 0.62);
  drawPineTree(ctx, 566, 388, 0.7);
  drawPineTree(ctx, 428, 380, 0.5);
  /* The big foreground pine that hosts the owl. */
  drawPineTree(ctx, 84, 416, 1.12);
  drawLine(ctx, 84, 300, 128, 292, '#78350f', 7);
  /* Difference 4: the owl is only in the original. */
  if (variant === 0) drawOwl(ctx, 108, 272);
  else drawBird(ctx, 108, 284, 0.62, '#38bdf8', '#0369a1', '#e0f2fe');
}

function drawOwl(ctx, x, y) {
  fillEllipse(ctx, x, y, 17, 21, '#92400e');
  fillEllipse(ctx, x, y + 7, 11, 13, '#fde68a');
  fillTriangle(ctx, x - 15, y - 14, x - 6, y - 24, x - 3, y - 12, '#78350f');
  fillTriangle(ctx, x + 15, y - 14, x + 6, y - 24, x + 3, y - 12, '#78350f');
  fillCircle(ctx, x - 7, y - 8, 7.5, '#fffbeb');
  fillCircle(ctx, x + 7, y - 8, 7.5, '#fffbeb');
  fillCircle(ctx, x - 7, y - 8, 3.4, '#1f2937');
  fillCircle(ctx, x + 7, y - 8, 3.4, '#1f2937');
  fillCircle(ctx, x - 8, y - 10, 1.2, '#ffffff');
  fillCircle(ctx, x + 6, y - 10, 1.2, '#ffffff');
  fillTriangle(ctx, x - 4, y - 1, x + 4, y - 1, x, y + 5, '#f59e0b');
  fillEllipse(ctx, x - 16, y + 4, 6, 13, '#78350f', 0.35);
  fillEllipse(ctx, x + 16, y + 4, 6, 13, '#78350f', -0.35);
  drawLine(ctx, x - 6, y + 21, x - 6, y + 26, '#f59e0b', 3);
  drawLine(ctx, x + 6, y + 21, x + 6, y + 26, '#f59e0b', 3);
}

function drawTrailSignpost(ctx, variant) {
  groundShadow(ctx, 196, 426, 34);
  fillRoundRect(ctx, 190, 344, 12, 82, 5, '#78350f');
  fillCircle(ctx, 196, 342, 8, '#92400e');
  fillEllipse(ctx, 196, 338, 10, 4.5, '#ffffff');
  /* Difference 6: the arrow board flips to point left in the twin. */
  const dir = variant === 1 ? -1 : 1;
  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.moveTo(196 - dir * 34, 356);
  ctx.lineTo(196 + dir * 30, 356);
  ctx.lineTo(196 + dir * 48, 368);
  ctx.lineTo(196 + dir * 30, 380);
  ctx.lineTo(196 - dir * 34, 380);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  drawStar(ctx, 196 - dir * 16, 368, 8, '#fef3c7');
  drawLine(ctx, 196 - dir * 2, 368, 196 + dir * 24, 368, '#fef3c7', 4);
  /* A second, smaller board that never changes. */
  fillRoundRect(ctx, 158, 388, 64, 18, 4, '#0f766e');
  ctx.fillStyle = '#ccfbf1';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SUMMIT', 190, 401);
  /* Lantern hanging from a side peg. */
  drawLine(ctx, 196, 352, 158, 352, '#78350f', 5);
  drawLine(ctx, 162, 352, 162, 362, '#1f2937', 2.6);
  fillRoundRect(ctx, 153, 362, 18, 22, 5, '#fde68a');
  ctx.strokeStyle = '#1f2937';
  ctx.lineWidth = 2.6;
  ctx.strokeRect(153, 362, 18, 22);
}
