# World Quest: Open World — Lagos District (Milestone 1)

Original Nigerian-led 3D open-world action-adventure. No GTA assets, characters,
maps or branding. Fictional in-game currency only; no gambling, loot boxes or pay-to-win.

## Play
Serve this folder over HTTP (module scripts need http, not file://):
`python3 -m http.server 8000` then open http://localhost:8000
Three.js is vendored locally (vendor/, MIT) so it also works offline after load.

## Controls
WASD move · Shift run · Space jump · E interact · F enter/exit danfo ·
drag mouse/touch camera · P pause · V save. Mobile: virtual joystick +
JUMP/ACT/RUN/CAR buttons.

## Milestone 1 content
Ojuelegba district: grid streets, signed shops, market stalls, lagoon + bridge
landmark, day/night cycle with lit windows and lamps, traffic, pedestrians,
3 interactive NPCs (Mama Nkechi, Tunde, Adaeze), one complete mission
(market parcel run), drivable danfo, minimap, save/load, pause, 3 heroes
(Ayo Swift, Zara Power, Kofi Shield).

## Honest limits
Procedural low-poly art, no interiors/combat/police yet, not tested on a
physical Android device. See docs/STATUS.md.
