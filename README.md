# Twin Lanterns — Spot the Difference

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jiayil390-lang/twin-lanterns-spot-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jiayil390-lang/twin-lanterns-spot-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

A complete spot-the-difference game for the
[make.fun](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
"best spot the difference game" bounty. Two near-identical pictures sit
side by side; click either one where the twins disagree.

## The game

Four original scenes, every pixel drawn in code on `<canvas>` — no
images, no libraries, no network requests, plays offline from `file://`:

| Scene | Difficulty | Differences |
| --- | --- | --- |
| ⚓ Harbor Dawn | Easy | 6 |
| 🔭 Mountain Observatory | Medium | 6 |
| 🐪 Desert Oasis | Hard | 7 |
| 🐢 Coral Reef | Expert | 7 |

26 differences in total. Found spots get a green ring and check badge on
**both** panels, with a big amber counter of how many remain.

- **Scoring** — 100 points per find, +10 per combo step, time bonus on
  completion; wrong clicks cost 15 points and break the combo.
- **Hints** — 3 per scene (−30 points) pulse a golden ring around a
  still-hidden difference.
- **Stars** — 1–3 per scene from speed and misses; solve all four for
  the Lantern Champion screen with confetti.
- **Sound** — synthesized WebAudio chimes (mutable), no audio files.
- **Keyboard** — `1`–`4` pick a scene, `H` hint, `R` restart,
  `M` sound, `Esc` menu, `Enter` confirms dialogs.

## Source layout

- `game/index.html` — page frame, HUD and overlay markup
- `game/style.css` — layout, HUD pills, panels and overlay styling
- `game/draw-helpers.js` — shared canvas primitives, seeded scatter
- `game/scene-harbor.js` — Harbor Dawn painting + its 6 differences
- `game/scene-observatory.js` — Mountain Observatory + 6 differences
- `game/scene-oasis.js` — Desert Oasis + 7 differences
- `game/scene-reef.js` — Coral Reef + 7 differences
- `game/sound-effects.js` — WebAudio sound effects
- `game/game.js` — state, scoring, input, markers, confetti, overlays

Each scene paints both twins from one draw function with a variant flag,
so only the intended differences ever differ between panels.

## Run it

Open `game/index.html` in desktop Chrome, or serve the folder:

```sh
python3 -m http.server --directory game 8080
# then visit http://localhost:8080
```

Hand-in (copies `game/` and `screenshots/` out and writes
`dossier.json` via the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
