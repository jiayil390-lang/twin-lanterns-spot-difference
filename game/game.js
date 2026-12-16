'use strict';
/* Twin Lanterns — game state, input, scoring and rendering loop.
   Four hand-drawn scenes, 26 differences, hints, combos and stars. */
const SCENES = [HARBOR_SCENE, OBSERVATORY_SCENE, OASIS_SCENE, REEF_SCENE];
const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
const HINTS_PER_SCENE = 3;
const POINTS_PER_FIND = 100;
const MISS_PENALTY = 15;
const HINT_PENALTY = 30;

const gameState = {
  sceneIndex: 0,
  foundIds: new Set(),
  completedScenes: new Set(),
  bestStars: {},
  score: 0,
  sceneScore: 0,
  misses: 0,
  hintsLeft: HINTS_PER_SCENE,
  combo: 0,
  elapsedSeconds: 0,
  timerRunning: false,
  hintTarget: null,
  hintUntil: 0,
  lastMiss: null,
  lastMissUntil: 0,
  findPops: [],
  overlayOpen: false,
};

const elements = {};
function cacheElements() {
  for (const id of [
    'left-canvas', 'right-canvas', 'remaining-count', 'found-count', 'score-count',
    'time-count', 'miss-count', 'hint-button', 'hint-count', 'sound-button',
    'restart-button', 'menu-button', 'scene-strip', 'progress-fill', 'message-line',
    'left-caption', 'right-caption', 'overlay', 'overlay-title', 'overlay-body',
    'overlay-stars', 'overlay-actions', 'confetti-canvas', 'panels',
  ]) {
    elements[id] = document.getElementById(id);
  }
}

function currentScene() {
  return SCENES[gameState.sceneIndex];
}

function remainingCount() {
  return currentScene().differences.length - gameState.foundIds.size;
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

function setMessage(text) {
  elements['message-line'].textContent = text;
}

/* ---------- scene flow ---------- */
function startScene(sceneIndex, keepScore) {
  gameState.sceneIndex = sceneIndex;
  gameState.foundIds = new Set();
  gameState.misses = 0;
  gameState.hintsLeft = HINTS_PER_SCENE;
  gameState.combo = 0;
  gameState.elapsedSeconds = 0;
  gameState.sceneScore = 0;
  gameState.hintTarget = null;
  gameState.lastMiss = null;
  gameState.findPops = [];
  if (!keepScore) gameState.score = 0;
  gameState.timerRunning = true;
  hideOverlay();
  const scene = currentScene();
  elements['left-caption'].textContent = scene.title;
  elements['right-caption'].textContent = scene.title;
  setMessage(`${scene.icon} ${scene.title} — find ${scene.differences.length} differences. Click either picture!`);
  buildSceneChips();
  updateHud();
}

function buildSceneChips() {
  const strip = elements['scene-strip'];
  strip.innerHTML = '';
  SCENES.forEach((scene, index) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'scene-chip'
      + (index === gameState.sceneIndex ? ' active' : '')
      + (gameState.completedScenes.has(scene.id) ? ' done' : '');
    const stars = gameState.bestStars[scene.id]
      ? ' ' + '★'.repeat(gameState.bestStars[scene.id])
      : '';
    chip.innerHTML = `<span class="chip-num">${gameState.completedScenes.has(scene.id) ? '✓' : index + 1}</span>`
      + `<span>${scene.icon} ${scene.title}${stars}</span>`
      + `<span class="chip-meta">${scene.subtitle}</span>`;
    chip.addEventListener('click', () => {
      SoundEffects.playClick();
      startScene(index, true);
    });
    strip.appendChild(chip);
  });
}

function updateHud() {
  const scene = currentScene();
  elements['remaining-count'].textContent = String(remainingCount());
  elements['found-count'].textContent = `${gameState.foundIds.size} / ${scene.differences.length}`;
  elements['score-count'].textContent = String(gameState.score);
  elements['time-count'].textContent = formatTime(gameState.elapsedSeconds);
  elements['miss-count'].textContent = String(gameState.misses);
  elements['hint-count'].textContent = String(gameState.hintsLeft);
  elements['hint-button'].disabled = gameState.hintsLeft <= 0 || remainingCount() <= 0;
  const percent = (gameState.foundIds.size / scene.differences.length) * 100;
  elements['progress-fill'].style.width = `${percent}%`;
}

/* ---------- picking ---------- */
function differenceAtPoint(x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of currentScene().differences) {
    if (gameState.foundIds.has(diff.id)) continue;
    const distance = Math.hypot(x - diff.x, y - diff.y);
    if (distance <= diff.r && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}

function handlePanelClick(x, y) {
  if (gameState.overlayOpen) return;
  const diff = differenceAtPoint(x, y);
  if (diff) registerFind(diff);
  else registerMiss(x, y);
}

function registerFind(diff) {
  gameState.foundIds.add(diff.id);
  gameState.combo += 1;
  const comboBonus = (gameState.combo - 1) * 10;
  const gained = POINTS_PER_FIND + comboBonus;
  gameState.score += gained;
  gameState.sceneScore += gained;
  gameState.findPops.push({ x: diff.x, y: diff.y, startedAt: performance.now() });
  if (gameState.hintTarget && gameState.hintTarget.id === diff.id) gameState.hintTarget = null;
  SoundEffects.playFound(gameState.combo);
  const left = remainingCount();
  if (left > 0) {
    setMessage(`✓ Found it — ${diff.label}! +${gained} pts · ${left} to go${gameState.combo > 1 ? ` · combo ×${gameState.combo}` : ''}`);
  }
  updateHud();
  if (left === 0) finishScene();
}

function registerMiss(x, y) {
  gameState.misses += 1;
  gameState.combo = 0;
  gameState.score = Math.max(0, gameState.score - MISS_PENALTY);
  gameState.sceneScore = Math.max(0, gameState.sceneScore - MISS_PENALTY);
  gameState.lastMiss = { x, y };
  gameState.lastMissUntil = performance.now() + 650;
  SoundEffects.playMiss();
  const panels = elements['panels'];
  panels.classList.remove('shake');
  void panels.offsetWidth;
  panels.classList.add('shake');
  setMessage(`✗ Not there — the twins agree at that spot. −${MISS_PENALTY} pts, combo lost.`);
  updateHud();
}

function useHint() {
  if (gameState.overlayOpen || gameState.hintsLeft <= 0 || remainingCount() <= 0) return;
  const unfound = currentScene().differences.filter((d) => !gameState.foundIds.has(d.id));
  gameState.hintTarget = unfound[Math.floor(Math.random() * unfound.length)];
  gameState.hintUntil = performance.now() + 2600;
  gameState.hintsLeft -= 1;
  gameState.score = Math.max(0, gameState.score - HINT_PENALTY);
  gameState.sceneScore = Math.max(0, gameState.sceneScore - HINT_PENALTY);
  SoundEffects.playHint();
  setMessage(`💡 A golden ring pulses around one difference… (−${HINT_PENALTY} pts)`);
  updateHud();
}

/* ---------- finishing, stars, overlays ---------- */
function starsForScene() {
  const parSeconds = currentScene().differences.length * 22;
  let stars = 1;
  if (gameState.misses <= 3 && gameState.elapsedSeconds <= parSeconds * 1.8) stars = 2;
  if (gameState.misses <= 1 && gameState.elapsedSeconds <= parSeconds) stars = 3;
  return stars;
}

function finishScene() {
  gameState.timerRunning = false;
  const scene = currentScene();
  const timeBonus = Math.max(0, 300 - Math.floor(gameState.elapsedSeconds) * 2);
  gameState.score += timeBonus;
  gameState.completedScenes.add(scene.id);
  const stars = starsForScene();
  gameState.bestStars[scene.id] = Math.max(gameState.bestStars[scene.id] || 0, stars);
  buildSceneChips();
  updateHud();
  const allDone = gameState.completedScenes.size === SCENES.length;
  if (allDone) {
    SoundEffects.playChampion();
    launchConfetti(260);
    const totalStars = SCENES.reduce((sum, s) => sum + (gameState.bestStars[s.id] || 0), 0);
    showOverlay(
      '🏆 Lantern Champion!',
      `All ${TOTAL_DIFFERENCES} differences across ${SCENES.length} scenes found. `
        + `Final score ${gameState.score} pts · ${totalStars} of ${SCENES.length * 3} stars. `
        + 'Replay any scene to chase a perfect three-star run.',
      '★'.repeat(Math.min(3, Math.ceil(totalStars / SCENES.length))),
      [
        { label: '↻ Play again', primary: true, action: () => { gameState.completedScenes.clear(); startScene(0, false); } },
        { label: '☰ Scene menu', action: showSceneMenu },
      ],
    );
  } else {
    SoundEffects.playSceneComplete();
    launchConfetti(150);
    const nextIndex = (gameState.sceneIndex + 1) % SCENES.length;
    showOverlay(
      `${scene.icon} ${scene.title} complete!`,
      `Every difference found in ${formatTime(gameState.elapsedSeconds)} with `
        + `${gameState.misses} miss${gameState.misses === 1 ? '' : 'es'}. `
        + `Time bonus +${timeBonus} pts · score ${gameState.score}.`,
      '★'.repeat(stars) + '☆'.repeat(3 - stars),
      [
        { label: `▶ Next: ${SCENES[nextIndex].title}`, primary: true, action: () => startScene(nextIndex, true) },
        { label: '↻ Replay scene', action: () => startScene(gameState.sceneIndex, true) },
        { label: '☰ Scene menu', action: showSceneMenu },
      ],
    );
  }
  setMessage(`🎉 ${scene.title} solved — ${remainingCount()} remaining.`);
}

function showOverlay(title, body, stars, actions) {
  gameState.overlayOpen = true;
  elements['overlay-title'].textContent = title;
  elements['overlay-body'].textContent = body;
  elements['overlay-stars'].textContent = stars || '';
  const box = elements['overlay-actions'];
  box.innerHTML = '';
  for (const item of actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'overlay-button' + (item.primary ? ' primary' : '');
    button.textContent = item.label;
    button.addEventListener('click', () => { SoundEffects.playClick(); item.action(); });
    box.appendChild(button);
  }
  elements['overlay'].hidden = false;
}

function hideOverlay() {
  gameState.overlayOpen = false;
  if (elements['overlay']) elements['overlay'].hidden = true;
}

function showSceneMenu() {
  const done = gameState.completedScenes.size;
  showOverlay(
    '🏮 Twin Lanterns',
    `Four hand-drawn scenes, ${TOTAL_DIFFERENCES} hidden changes. `
      + (done ? `${done} of ${SCENES.length} scenes solved so far. ` : '')
      + 'Pick a scene — wrong clicks cost 15 points, hints cost 30.',
    '',
    SCENES.map((scene, index) => ({
      label: `${scene.icon} ${scene.title}`,
      primary: index === gameState.sceneIndex,
      action: () => startScene(index, true),
    })),
  );
}

/* ---------- confetti ---------- */
const confettiPieces = [];
function launchConfetti(count) {
  const canvas = elements['confetti-canvas'];
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#f59e0b', '#2dd4bf', '#ec4899', '#a3e635', '#818cf8', '#fde047'];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: -30 - Math.random() * canvas.height * 0.45,
      w: 6 + Math.random() * 7,
      h: 9 + Math.random() * 9,
      vy: 2.1 + Math.random() * 3.2,
      vx: -1.4 + Math.random() * 2.8,
      angle: Math.random() * Math.PI,
      spin: -0.14 + Math.random() * 0.28,
      color: colors[i % colors.length],
    });
  }
}

function stepConfetti() {
  const canvas = elements['confetti-canvas'];
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = confettiPieces.length - 1; i >= 0; i--) {
    const piece = confettiPieces[i];
    piece.x += piece.vx;
    piece.y += piece.vy;
    piece.angle += piece.spin;
    if (piece.y > canvas.height + 40) { confettiPieces.splice(i, 1); continue; }
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.angle);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
    ctx.restore();
  }
}

/* ---------- rendering ---------- */
function drawPanel(canvas, variant, now) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  currentScene().draw(ctx, variant);
  drawFoundMarkers(ctx, now);
  drawHintRing(ctx, now);
  drawMissMark(ctx, now);
}

function drawFoundMarkers(ctx, now) {
  for (const diff of currentScene().differences) {
    if (!gameState.foundIds.has(diff.id)) continue;
    const pop = gameState.findPops.find((p) => p.x === diff.x && p.y === diff.y);
    let scale = 1;
    if (pop) {
      const age = (now - pop.startedAt) / 380;
      if (age < 1) scale = 1.55 - 0.55 * (1 - Math.pow(1 - age, 3));
    }
    const radius = 30 * scale;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 6;
    strokeCircle(ctx, diff.x, diff.y, radius, '#ffffff', 7.5);
    ctx.restore();
    strokeCircle(ctx, diff.x, diff.y, radius, '#16a34a', 4.6);
    /* Check badge at the ring's upper right. */
    const bx = diff.x + radius * 0.72;
    const by = diff.y - radius * 0.72;
    fillCircle(ctx, bx, by, 11, '#16a34a');
    strokeCircle(ctx, bx, by, 11, '#ffffff', 3);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 5.5, by + 0.5);
    ctx.lineTo(bx - 1.5, by + 4.5);
    ctx.lineTo(bx + 6, by - 4.5);
    ctx.stroke();
  }
}

function drawHintRing(ctx, now) {
  if (!gameState.hintTarget || now > gameState.hintUntil) return;
  const diff = gameState.hintTarget;
  const pulse = 34 + Math.sin(now / 130) * 7;
  ctx.save();
  ctx.shadowColor = 'rgba(250, 204, 21, 0.95)';
  ctx.shadowBlur = 18;
  strokeCircle(ctx, diff.x, diff.y, pulse, '#facc15', 5.5);
  ctx.restore();
  strokeCircle(ctx, diff.x, diff.y, pulse + 9, 'rgba(250, 204, 21, 0.5)', 3);
}

function drawMissMark(ctx, now) {
  if (!gameState.lastMiss || now > gameState.lastMissUntil) return;
  const { x, y } = gameState.lastMiss;
  const fade = (gameState.lastMissUntil - now) / 650;
  ctx.save();
  ctx.globalAlpha = Math.min(1, fade + 0.25);
  strokeCircle(ctx, x, y, 17, '#ffffff', 7);
  strokeCircle(ctx, x, y, 17, '#dc2626', 4.4);
  drawLine(ctx, x - 8, y - 8, x + 8, y + 8, '#dc2626', 5);
  drawLine(ctx, x + 8, y - 8, x - 8, y + 8, '#dc2626', 5);
  ctx.restore();
}

let lastFrameAt = performance.now();
let lastWholeSecond = -1;
function renderLoop(now) {
  const deltaSeconds = Math.min(0.1, (now - lastFrameAt) / 1000);
  lastFrameAt = now;
  if (gameState.timerRunning && !gameState.overlayOpen) {
    gameState.elapsedSeconds += deltaSeconds;
    const whole = Math.floor(gameState.elapsedSeconds);
    if (whole !== lastWholeSecond) {
      lastWholeSecond = whole;
      elements['time-count'].textContent = formatTime(gameState.elapsedSeconds);
    }
  }
  drawPanel(elements['left-canvas'], 0, now);
  drawPanel(elements['right-canvas'], 1, now);
  if (confettiPieces.length) stepConfetti();
  requestAnimationFrame(renderLoop);
}

/* ---------- input wiring ---------- */
function panelPointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

function wireInput() {
  for (const id of ['left-canvas', 'right-canvas']) {
    elements[id].addEventListener('pointerdown', (event) => {
      const point = panelPointFromEvent(elements[id], event);
      handlePanelClick(point.x, point.y);
    });
  }
  elements['hint-button'].addEventListener('click', useHint);
  elements['restart-button'].addEventListener('click', () => {
    SoundEffects.playClick();
    startScene(gameState.sceneIndex, true);
  });
  elements['menu-button'].addEventListener('click', () => {
    SoundEffects.playClick();
    showSceneMenu();
  });
  elements['sound-button'].addEventListener('click', toggleSound);
  document.addEventListener('keydown', handleKeydown);
}

function toggleSound() {
  const muted = SoundEffects.toggleMuted();
  elements['sound-button'].innerHTML = muted ? '🔇 Muted' : '🔊 Sound';
  setMessage(muted ? 'Sound off. Press M to bring it back.' : 'Sound on.');
}

function handleKeydown(event) {
  const key = event.key.toLowerCase();
  if (key >= '1' && key <= String(SCENES.length)) {
    startScene(Number(key) - 1, true);
  } else if (key === 'h') useHint();
  else if (key === 'r') startScene(gameState.sceneIndex, true);
  else if (key === 'm') toggleSound();
  else if (key === 'escape') {
    if (gameState.overlayOpen) hideOverlay();
    else showSceneMenu();
  } else if (key === 'enter' && gameState.overlayOpen) {
    const primary = elements['overlay-actions'].querySelector('.primary')
      || elements['overlay-actions'].querySelector('button');
    if (primary) primary.click();
  }
}

/* ---------- screenshot staging + test hook ----------
   Opening the page with #shot=1..4 stages a real mid-game state (some
   differences already found through the normal find path, the rest
   still hiding) so screenshots show the game exactly as played.
   TwinLanternsTest lets automated checks click every difference. */
function stageScreenshotState(shotNumber) {
  const plans = [
    { scene: 0, finds: 3, seconds: 47, misses: 1 },
    { scene: 1, finds: 3, seconds: 83, misses: 2 },
    { scene: 2, finds: 4, seconds: 124, misses: 1 },
    { scene: 3, finds: 4, seconds: 156, misses: 2 },
  ];
  const plan = plans[shotNumber - 1] || plans[0];
  startScene(plan.scene, false);
  gameState.elapsedSeconds = plan.seconds;
  gameState.misses = plan.misses;
  const diffs = currentScene().differences;
  /* Find a spread-out subset, leaving several still hidden. */
  const order = [0, 2, 4, 1, 5, 3, 6].filter((i) => i < diffs.length);
  for (let i = 0; i < plan.finds; i++) {
    const diff = diffs[order[i]];
    gameState.foundIds.add(diff.id);
    gameState.score += POINTS_PER_FIND + i * 10;
  }
  gameState.combo = plan.finds;
  gameState.findPops = [];
  gameState.timerRunning = false;
  setMessage(`✓ ${gameState.foundIds.size} found — ${remainingCount()} differences still hiding. Click either picture!`);
  updateHud();
}

window.TwinLanternsTest = {
  scenes: () => SCENES.map((scene) => ({
    id: scene.id,
    title: scene.title,
    differences: scene.differences.map((d) => ({ id: d.id, x: d.x, y: d.y, r: d.r })),
  })),
  startScene: (index) => startScene(index, false),
  clickAt: (x, y) => handlePanelClick(x, y),
  state: () => ({
    sceneIndex: gameState.sceneIndex,
    found: [...gameState.foundIds],
    remaining: remainingCount(),
    score: gameState.score,
    misses: gameState.misses,
    overlayOpen: gameState.overlayOpen,
    completed: [...gameState.completedScenes],
  }),
};

/* ---------- boot ---------- */
cacheElements();
wireInput();
startScene(0, false);
const shotMatch = /shot=([1-4])/.exec(window.location.hash || '');
if (shotMatch) stageScreenshotState(Number(shotMatch[1]));
requestAnimationFrame(renderLoop);
