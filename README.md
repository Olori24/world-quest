# Bolaji's World Quest — Reborn 🌍

A fresh, self-contained canvas action-adventure built from scratch in a single
`index.html`. **No external assets** — every hero, enemy, city skyline and sound
effect is drawn or synthesised in code (Canvas 2D + WebAudio).

## Play

Open `index.html` in any modern browser (double-click it, or serve the folder):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Works on desktop and mobile (responsive 16:9 stage, touch controls appear on
touch devices).

## The journey

Fight through escalating waves across 7 cities, each with its own sky, ground,
landmark and mission:

**Lagos → Abuja → Benin → Osogbo → Nairobi → Tokyo → New York**

Every 5th wave is a **boss** (radial bullet rings, charges, minion summons,
three phases). Beat the boss to unlock the next city.

## Heroes

| Hero | Role | Style |
|---|---|---|
| 🏃🏾 Ayo Swift | **Speed** | Fastest movement, quick attacks, short dash cooldown |
| 🦸🏾‍♀️ Zara Power | **Power** | Heavy blade, double damage, slower swings |
| 🛡️ Kofi Shield | **Shield** | Regenerating energy shield soaks damage |

## Controls

| Action | Keyboard | Mobile |
|---|---|---|
| Move | `WASD` / arrow keys | Virtual joystick |
| Attack (hold to keep swinging) | `Space` / `J` | ⚔️ ATTACK button |
| Dash (brief invincibility) | `Shift` / `K` | DASH button |
| Special nova (meter full) | `L` / `E` | SPECIAL button |
| Pause | `P` / `Esc` | ⏸️ button |
| Mute | `M` | 🔊 button |

## Systems

- **Enemies with AI:** chasers, telegraphed dashers, keep-away shooters,
  armoured tanks, and multi-phase bosses — with separation steering.
- **Coins & XP:** enemies drop ₦ coins that magnetise to you; XP levels you up
  (+max HP, +power, heal). Level/coins persist between sessions.
- **Combo multiplier:** chain hits within 2.5 s to raise your multiplier
  (up to ×3.0) for bonus coins and XP. Taking a hit resets it.
- **Power-ups:** ❤️ heal, ⚡ speed, 💪 power, 🛡️ shield, 🧲 coin magnet.
- **Daily streak:** come back each day to grow your streak and claim a bonus
  (50 + 25/day, capped). Stored in `localStorage` along with unlocked cities,
  best wave, chosen hero/city and mute preference.
- **Game feel:** particles, screen shake, hit-flash vignette, floating damage
  numbers, attack arcs, dash ghosts, wave banners, synth SFX with mute.
- **Performance:** `requestAnimationFrame` with delta-time and clamped frame
  spikes, capped particle counts, no images or network requests.

## Files

- `index.html` — the entire game (HTML + CSS + JS, ~850 lines)
- `README.md` — this file
