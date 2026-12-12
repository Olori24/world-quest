# Architecture
Decision: Three.js web 3D (vendored, MIT) over Godot for milestone 1.
Why: instant playable preview on Android/desktop browsers, no install,
reuses existing web repo skills, zero cost, easy PR review. Godot remains
the candidate for a native Android build once gameplay is proven; the
mission/NPC/economy design ports directly.
Structure: index.html shell/HUD/touch UI; game.js single-module engine
(scene, district generation, characters, vehicles, traffic/ped AI,
dialogue/mission state machine, minimap, save/load). Procedural assets only.
2D World Quest (main + PR #3 Reborn) preserved untouched; this lives in
open-world/ in the repo layout proposed for the PR.
