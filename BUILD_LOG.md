# Build log — Twin Lanterns (makefun-entry-v2)

An honest record of how this entry was made. This file is **not** a
transcript and does not replace one (see "Known gaps").

Built fresh on 2026-12-16 for the round that opened 2026-12-16 12:00
Asia/Shanghai (deadline 2026-12-17 12:00 Asia/Shanghai), in a session
that started after the opening. The previous entry
(`../makefun-entry/`, "Twin Peeks") was not reused: its game code was
not read, copied or screenshotted; only its `BUILD_LOG.md` was read for
the feature bar to beat (3 scenes / 20 differences).

## What was built

- **Game**: static files under `game/`, no frameworks, no CDN, no
  network requests, no external assets; plays offline from `file://`
  in desktop Chrome with mouse and keyboard.
  - `game/index.html` — page frame, HUD, overlay markup
  - `game/style.css` — layout, HUD pills, panels, overlay
  - `game/draw-helpers.js` — canvas primitives, seeded scatter
  - `game/scene-harbor.js`, `game/scene-observatory.js`,
    `game/scene-oasis.js`, `game/scene-reef.js` — one scene each
  - `game/sound-effects.js` — synthesized WebAudio effects
  - `game/game.js` — state, scoring, input, markers, confetti
- **Scenes** (all art original, drawn in code on `<canvas>`,
  590×440 logical units rendered at 2×; both twins painted by the same
  draw function with a variant flag, seeded scatter identical, so only
  the intended differences differ):
  1. ⚓ Harbor Dawn — 6 differences (lighthouse flag colour, sail
     emblem star/heart, missing gull, buoy repaint, cottage window
     dark, crab/starfish).
  2. 🔭 Mountain Observatory — 6 (moon phase, constellation star out,
     telescope lens colour, owl/bluebird, cabin lantern colour,
     signpost arrow flips).
  3. 🐪 Desert Oasis — 7 (palm dates colour, sky bird gone, tent flag
     colour, camel blanket swap, cactus flower colour, frog/lotus,
     missing clay pot).
  4. 🐢 Coral Reef — 7 (jellyfish colour, clownfish stripe, turtle
     shell star gone, seahorse colour, octopus pearl/shell, treasure
     chest lid, starfish colour).
  - **26 differences in total** across 4 scenes (old entry: 20 / 3).
- **Gameplay**: click either panel to ring a find on both panels (green
  ring + check badge, pop animation); big amber Remaining counter plus
  Found/Score/Time/Misses HUD and progress bar; wrong clicks shake,
  flash ✗, −15 points and break the combo; +100 per find, +10 per
  combo step, time bonus; 3 hints per scene (−30) pulse a golden ring;
  1–3 star rating per scene, level-select chips, scene-complete and
  Lantern Champion overlays, confetti; mutable WebAudio sound;
  keyboard `1`–`4`/`H`/`R`/`M`/`Esc`/`Enter`.

## Verification actually performed

- `node --check` passes on every `game/*.js` file.
- Headless Chromium (Playwright-core driving a stock Chromium build,
  viewport 1280×800, `file://`): **all 26 differences were
  individually clicked** through the game's own click handler at their
  exact centres — found count stepped correctly in every scene, each
  scene completed (remaining 0, completion overlay shown, scene marked
  completed). No page errors, no console errors, and **zero non-file
  network requests** observed.
- Real mouse clicks on the rendered canvases (both panels) found 3
  differences; a deliberate miss registered (misses 1, −15 pts) and
  the `H` hint key fired (−30 pts, hint ring shown).
- 4 screenshots captured from the real game at 1280×800, one per
  scene, staged mid-game via the game's `#shot=1..4` state (3–4 found
  with markers on both panels, 3 still unfound, Remaining counter
  visible), palette-quantized to 83–99 KB each (≤256 KiB) at unchanged
  1280×800, and each visually inspected. Never composited or faked.
- `MAKEFUN_OUTPUT_DIR=/tmp/makefun-v2-out node main.ts` exits 0 and
  writes `dossier.json` (599,908 bytes) plus `game/` (9 files) and
  `screenshots/` (4 PNGs) to the output directory. A second run to a
  different directory produced a byte-identical dossier
  (sha256 `24c293b8…`).
- `vendor/makefun-game.ts` is the kit starter copy unchanged
  (sha256 `dc671875…`, identical to the kit's). `main.ts`, all game
  source, README and LICENSE were authored in this session.
- `grep` confirms no `http(s)://`, `fetch(` or `XMLHttpRequest`
  anywhere under `game/`.

## Repository packaging

- Root `main.ts`, MIT `LICENSE`, `game/`, `screenshots/` (4 PNGs,
  cover first by name), `vendor/makefun-game.ts`, README carrying the
  competition's three live make.fun badges with `{owner}`/`{repo}`
  placeholders still to fill in.
- Local git repository, everything committed, working tree clean.
  **Not pushed; no GitHub repository created; nothing submitted.**

## Known gaps — must be closed before submitting

1. **Transcripts are not bundled.** The bounty requires the AI
   coding-agent session transcripts that built the game, bundled with
   the kit CLI (`node cli/makefun.mjs bundle`). This build log is a
   summary, not a substitute. The building session started after this
   round opened, which the transcript gate requires, but the bundle
   itself still has to be produced and checked.
2. **Not published.** Submitting still needs the user's GitHub login:
   a public GitHub repository owned by the entrant's account (created
   at/after the round opening), README badge placeholders
   `{owner}`/`{repo}` replaced with the real owner/repo, GitHub About
   set (website on make.fun, topic `makefun`), a push of this commit,
   and the entry submitted with repo URL + commit SHA + transcript
   bundle before 2026-12-17 12:00 Asia/Shanghai. Wallet signing /
   make.fun account steps, if the round requires them, are also still
   pending the user.
3. Screenshots were taken in headless Chromium on Linux; the game was
   not manually play-tested in desktop Chrome on Windows, though it
   uses only standard canvas/DOM/WebAudio APIs.
