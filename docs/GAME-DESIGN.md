# WORLD QUEST REBORN + OWO TÀ — Game Design & Character Bible

**Owner:** Bolaji Akande / NSOS Technology
**Status of this document:** Design proposal and production bible, 12 December 2026.
**Rule for reading it:** Nothing in this document is a claim that a feature exists unless it is tagged **[IMPLEMENTED]** or **[IN REVIEW]** below. Everything else is **[PLANNED]** or **[PROPOSED]** — to be built, tested on a real device, and only then described as done.

> **Tag legend**
> - **[IMPLEMENTED]** — verified in the source checked for this bible.
> - **[IN REVIEW]** — exists on an unmerged branch/PR; not in `main`, not owner-verified on a physical device.
> - **[PLANNED]** — already stated as a goal in the project's own README/roadmap.
> - **[PROPOSED]** — new design in this bible; needs Bolaji's approval before it becomes scope.

---

## 1. The honest starting point

### 1.1 WORLD QUEST — what exists today **[IMPLEMENTED]**

A mobile-first web prototype (plain HTML/CSS/JS, no build step):

- 7 selectable/discoverable destinations: Lagos, Abuja, Benin City, Osogbo, Nairobi, Tokyo, New York.
- A 10×7 canvas grid map; move with WASD/arrow keys, on-screen buttons, or swipe.
- 5 one-time missions: Market Runner (economy), Landmark Scout (exploration), Help a Neighbor (community), City Scholar (3-question trivia pool), Hidden Cache (reach your city's map coordinates).
- XP/level progression (100 XP per level), reputation titles (Rookie → Explorer → Trailblazer → Legend).
- Virtual Quest Coins: start 250; mission rewards 60–120; +20 per new city; daily bonus +50 with a consecutive-day streak.
- Field journal (last 12 entries), local-storage save (`world-quest-save-v3`, migrates v2). No account, no cloud sync.
- Explicitly **not** implemented: deposits, withdrawals, payments, real-money earning, Supabase auth/cloud saves, server-authoritative rewards, multiplayer, anti-cheat. Coins have no cash value — and this bible keeps it that way permanently (see §9).

**Design diagnosis:** the prototype has the right skeleton (cities, missions, XP, daily, journal) but the loop ends in one sitting: 5 missions, no repeatable play, no characters, no reason to return after day 2 except +50 coins. "World Quest upgraded" (§3) fixes the loop without pretending it is a 3D game.

### 1.2 OWO TÀ — what exists today

- **[IMPLEMENTED]** Phase 001 Godot 4.3 foundation merged to `main`: project structure, startup/test scene, validation scripts, Android export presets, engineering/licence docs, README art direction (original SVG illustrations — brand concepts, **not** screenshots).
- **[IN REVIEW]** Phase 002 on unmerged PR #3: one greybox 3D district blockout, placeholder (capsule) player, third-person camera, walk/run/jump, touch controls. CI/Android export passed for a tested merge result; **not yet confirmed installed/tested by Bolaji on a physical Android device**. No production characters, vehicles, traffic, pedestrians, or missions yet.
- **[PLANNED]** (from the repo's own roadmap): Phase 003 first rigged/animated Nigerian character + character select; Phase 004 playable district slice (traffic, pedestrians, interactables, vehicles, missions); Phase 005 progression (OWO currency, upgrades, customisation, crew/district progression); Phase 006 more districts/characters/missions, optimisation; multiplayer only after single-player is stable.
- **[PLANNED]** Setting: fictionalised Ojuelegba, Oshodi, Agege, Mushin, Lekki, Victoria Island. Vehicles: danfo, keke, okada, taxis, private cars. Virtual currency: **OWO**. Nigerian Pidgin dialogue, Lagos humour, original music. Tagline: *"Lagos no dey wait. Find your lane. Build your name. Own your street."*

### 1.3 How the two games relate **[PROPOSED]**

One universe, two doors:

| | WORLD QUEST REBORN (web) | OWO TÀ (Android, Godot 3D) |
|---|---|---|
| Role | The map / companion / daily game anyone can open from a link | The flagship: you *live* in Lagos in 3D |
| Session | 2–5 minutes | 5–20 minutes |
| Fantasy | "I am building a legend across cities" | "I am building my name on these streets" |
| Shared | Crew characters, OWO naming, district/city lore, season themes, art palette | Same crew, same season story beats |
| Not shared (until proven) | No cross-save, no shared wallet, no account linking — promise none of it until a server exists and is tested | Same |

This gives Bolaji a shareable link today (World Quest) that markets the flagship (OWO TÀ), without splitting effort into two unrelated games. Every World Quest season can tease the next OWO TÀ district; every OWO TÀ release gets a World Quest event.

---

## 2. Vision and pillars

**One-line vision:** *A joyful Lagos street adventure where an ordinary young crew builds its name district by district — by helping people, mastering the roads, and out-driving rivals — never by gambling, grinding misery, or paying to win.*

**Design pillars (every feature must serve at least one; if it serves none, cut it):**

1. **Lagos is the character.** Districts feel different in colour, traffic, sound, jobs, and humour — not reskins.
2. **Crew over grind.** You return for people (crew stories, bonds, banter), not just numbers.
3. **Skill you can feel.** Driving, routing, and timing improve visibly; mastery is the reward.
4. **Respect the player.** No gambling mechanics, no loot boxes, no real-money earning claims, no punishment for missing a day, no pay-to-win. Fun first, honest always — the NSOS "proof, not promises" standard applied to games.
5. **Runs on the phone in your pocket.** Mid-range Android first; beauty that survives a bus ride (offline-friendly core, small downloads, battery-aware).

**Audience [PROPOSED]:** Primary — Nigerian and diaspora players 16–35 on Android who have never seen their streets as the hero of a 3D game. Secondary — global players curious about Lagos street culture (the World Quest door). Content rating target: Everyone/PEGI 7-style — rivalry and racing, no graphic violence, no crime-glorification; you win by skill, service, and reputation.

**Tone:** Warm, funny, proud. Pidgin used naturally and sparingly (with subtitles/glossary), never as mockery. Struggle is real (traffic, NEPA jokes, rain) but the game is about agency, not suffering.

---

## 3. The core loop — compelling, ethical, repeatable

We deliberately say **compelling**, not "addictive-by-design." The loop below uses proven retention craft (clear goals, near-term rewards, mastery, social proof, collection) while banning dark patterns (§3.4).

### 3.1 The 90-second loop (moment to moment) **[PROPOSED]**

**See a need → pick a route → drive/act with skill → get thanked + paid in OWO → one small upgrade or unlock ticks closer.**

- A job card pops at a junction/market/garage: *"Mama Nkechi's fabrics must reach Oshodi before the rain"* (timer generous, not stressful).
- You choose vehicle + route (short-cut through Mushin back streets vs main road). Choice is the game.
- Driving skill moments: clean overtakes, near-miss bonuses (safe-passage, not reckless reward — see §6.3), checkpoint flow, passenger comfort meter for danfo/keke jobs.
- Payoff is triple: OWO + district reputation + a human thank-you line from a character you know. Numbers alone don't retain; gratitude does.

### 3.2 The session loop (5–15 minutes) **[PROPOSED]**

1. **Open to a gift, not a debt:** daily route board shows 3 jobs matched to your level/district + 1 crew request. No expired-timer guilt.
2. **One story beat:** a 60–90s crew scene or rival encounter advances the district arc.
3. **Two or three jobs/races** (mix: delivery, passenger run, checkpoint race, help-a-neighbour).
4. **Spend & show:** upgrade one thing (vehicle part, outfit, garage decor), see it immediately in the world.
5. **A reason to come back tomorrow that is a promise, not a threat:** *"Tayo's keke final is tomorrow — your crew is counting on you"* + tomorrow's board preview.

### 3.3 The long loop (weeks/seasons) **[PROPOSED]**

District by district: earn reputation → unlock district → recruit its crew member → beat its rival crew fairly → open its garage/market → the map visibly brightens (lights, murals, your crew's colours) because of you. Season arc (§8) layers a city-wide festival/competition on top.

### 3.4 Ethical guardrails (non-negotiable)

- **No gambling:** no loot boxes, gacha, spin wheels, scratch cards, randomised paid rewards, or "bet your OWO" mechanics. Randomness only in traffic/weather/job offers — never in what money buys.
- **No real-money value:** OWO and Quest Coins are fictional, non-transferable, non-cashable, and labelled so in-game. Never market earnings.
- **No punishment loops:** streaks freeze/pause, never reset to zero with shame copy; no energy timers blocking play; no expiring paid items.
- **No pay-to-win:** money buys cosmetics, expansions, convenience that doesn't skip skill gates in competitive modes.
- **Session respect:** natural stopping points every ~5 minutes; optional "wind-down" summary; no infinite auto-play chains. Playtime reminders for younger players; parental info page.
- **Transparent odds/prices:** every price in plain naira/dollars before purchase; no fake discounts, no countdown pressure on purchases.

### 3.5 WORLD QUEST REBORN loop upgrade **[PROPOSED]**

Keep the web game light; make it repeatable:

- **Repeatable mission deck:** missions regenerate daily per city with 3 difficulty tiers and modifiers (rain day, market day, festival) instead of 5 one-time tasks. Trivia pool grows per city (sourced facts, reviewed — no invented "facts").
- **Crew cards:** the OWO TÀ crew (§5) appear as companions; each gives a passive (e.g., +10% economy rewards) and a short daily dialogue. Collection = stories unlocked, not rarity gambling — every card earnable deterministically.
- **City mastery:** each city has 5 stars (explore, knowledge, economy, community, treasure); stars unlock city postcards/journal lore and, later, OWO TÀ district teasers.
- **Weekly expedition:** one shared route (e.g., Lagos → Osogbo → Benin City) with a target score; purely cooperative/global counter ("players together completed 10,000 deliveries") — no leaderboard shaming, optional personal best.
- **Keep:** local save first; cloud save only when auth exists and is tested **[PLANNED, not promised]**.

---

## 4. World: districts and vehicles

### 4.1 Districts **[PLANNED setting; gameplay identities PROPOSED]**

Each district = one visual palette, one traffic personality, one job family, one crew recruit, one rival crew, one signature event. Unlock order teaches one new skill at a time.

| # | District | Fantasy / look | Signature gameplay | Teaches |
|---|---|---|---|---|
| 1 | **Ojuelegba** (start) | Junction energy, danfo yellow, warm sodium light, music from every shop | Short passenger hops, junction flow | Steering, checkpoints, comfort meter |
| 2 | **Mushin** | Dense markets, fabric colour, narrow back streets | Delivery routing, shortcut discovery | Route choice, map knowledge |
| 3 | **Agege** | Rail crossing, bread sellers, early-morning gold | Timed dawn runs, train-crossing timing | Timing, patience vs speed |
| 4 | **Oshodi** | The great interchange — bridges, crowds, organised chaos | Multi-stop danfo routes, crowd navigation | Planning, vehicle capacity |
| 5 | **Lekki** | New roads, estates, beach light, keke zones | Longer cruises, photo spots, courier contracts | Endurance, vehicle tuning |
| 6 | **Victoria Island** | Skyline, corporate polish, night neon | Prestige races, gala-night events, final rival showdown | Everything, at speed |

Fictionalised, not 1:1 maps: recognisable flavour, original layouts, no real business logos, no real person's likeness. District "brightening" (§3.3) is the visual progress bar.

### 4.2 Vehicles **[PLANNED types; handling design PROPOSED]**

| Vehicle | Strength | Weakness | Signature jobs | Feel |
|---|---|---|---|---|
| **Okada** (motorcycle) | Fastest in traffic, tiny gaps | Low capacity, comfort fragile in rain | Urgent parcels, checkpoint sprints | Nimble, risky, joyful |
| **Keke** (tricycle) | Balanced, cheap to run, turns on a coin | Modest top speed | Short passenger hops, market runs | Friendly, scrappy |
| **Danfo** (bus) | Capacity = big OWO per route, crew rides along | Wide, slow to accelerate | Multi-stop routes, festival shuttles | Powerful, communal |
| **Taxi** | Comfort king, prestige clients | Picky passengers, upkeep | VI/Lekki contracts, airport-style runs | Smooth, proud |
| **Private car** (unlockable range) | Tuning depth, race class | Expensive upkeep | Rival races, season events | Aspirational |

Handling model **[PROPOSED]:** arcade, forgiving, readable — strong steering assist at low speed, drift button for style (style points, never required), collisions slow you and cost comfort/reputation, never gore or wreckage spectacle. Every vehicle fully playable without paying; cosmetics (paint, danfo slogans you write from approved word tiles, keke canopy patterns, okada helmet art) are the expression layer.

### 4.3 Mission families **[PROPOSED]**

1. **Passenger Run** — comfort + time + correct stops.
2. **Market Delivery** — cargo care (fragile fabrics/eggs!) + route choice.
3. **Checkpoint Race** — vs rival crew or ghost times; clean lines beat raw speed.
4. **Help a Neighbour** — no timer; story + reputation (push a stalled keke, guide a lost visitor, rain rescue).
5. **Garage Rescue** — reach a broken-down crew member with parts before dark.
6. **Festival Shift** (seasonal) — high-volume joyful chaos, cooperative global counter.

Every mission: 1–3 stars (finish / clean / masterful), first-clear story, replay for mastery, **never** replay-or-pay.

---

## 5. Character bible — the crew **[PROPOSED — all names, people and lines below are original proposals, not existing characters]**

**Casting principles:** Nigerian male and female leads with distinct silhouettes readable at phone size; varied skin tones, hair, body types, faith/cultural dress handled respectfully and accurately; no caricatures; each character wants something beyond money; abilities are *support* abilities (they help, they don't gatekeep fun). Player character is customisable (name, look, outfit) **[PLANNED]**; the crew below are companions you recruit district by district. Voice: short Pidgin/English barks with subtitles; full voice acting only if budget/quality allows — text-first, never bad VO.

### 5.1 The player — "The New Name"

- **Role:** You. Arrived in Ojuelegba with one bag and a borrowed keke key.
- **Personality:** Defined by choices — generous, daring, or shrewd dialogue picks tint reputation titles, never lock content.
- **Visual identity:** Customisable; signature item is a crew-colour scarf/band that gains a district stripe per unlock — your progress worn on your body.
- **Ability:** *Find Your Lane* — brief slow-time route preview at junctions (cooldown), teaching planning over panic.

### 5.2 Core crew (recruit order = district order)

**1. TAYO — The Keke Heart (Ojuelegba)**
- *Personality:* Warm, funny, incapable of passing someone who needs help. The crew's conscience.
- *Want:* Own his keke outright instead of renting it daily — the game's first emotional goal.
- *Ability:* **Passenger Whisperer** — comfort meter decays 30% slower; passengers tip stories (lore) more often.
- *Visual:* Lagos-yellow keke-driver vest over teal tee, short twists, ever-present smile, chipped front tooth; palette yellow/teal.
- *Line:* "No worry, we go reach. Lagos traffic na just story wey never finish."

**2. FUNMI — The Market Brain (Mushin)**
- *Personality:* Sharp, organised, three steps ahead; runs her auntie's fabric stall like a logistics company.
- *Want:* Build a delivery network so market women stop losing goods to chaos.
- *Ability:* **Market Sense** — delivery jobs show best-price windows and fragile-cargo warnings; +OWO on economy jobs.
- *Visual:* Ankara headwrap (rotating patterns = cosmetic unlocks), coral blouse, tablet in a fabric sling; palette coral/cream.
- *Line:* "Speed no be strategy. Make we plan the route, then we fly."

**3. IBRAHIM — The Dawn Rider (Agege)**
- *Personality:* Calm, precise, up before the city; okada rider who treats every ride like a promise.
- *Want:* Fund his younger sister's nursing school — quietly, without pity.
- *Ability:* **Dawn Routes** — early-morning jobs pay bonus; rain handling improved for the whole crew.
- *Visual:* Deep-blue riding jacket, reflective stripe, close-cropped hair, prayer beads on the handlebar (treated plainly, never as a joke); palette city blue/cream.
- *Line:* "Road clear no mean make you rush. Na who reach house win."

**4. CHIAMAKA "CHIA" — The Danfo Captain (Oshodi)**
- *Personality:* Commanding, hilarious, conducts a full danfo like an orchestra; nobody argues with Chia's loading order.
- *Want:* Her own danfo route licence and a bus painted with her mother's name.
- *Ability:* **Full Load** — danfo capacity +2, multi-stop routes chain bonuses; crowd zones slow you less.
- *Visual:* Bold braids with gold cuffs, conductor's satchel, whistle she only uses for comedy; palette danfo yellow/coral.
- *Line:* "Enter with your change o! …You, fine driver, na you I dey follow today."

**5. SEUN — The Tuner (Lekki)**
- *Personality:* Quiet genius, speaks in engine sounds; builds beauty from spare parts.
- *Want:* A real garage where street kids learn mechanics free.
- *Ability:* **Spare-Part Magic** — upgrades cost 15% less OWO; unlocks tuning depth (gear ratios, tyre choice) earlier.
- *Visual:* Oil-smudge cheek she refuses to wipe, mint-green overalls tied at waist, locs in a high wrap; palette street teal/mint.
- *Line:* "Your engine dey sing off-key. Give me ten minutes."

**6. ADAEZE — The Island Closer (Victoria Island)**
- *Personality:* Polished, witty, former corporate PA who chose the streets on her own terms.
- *Want:* Prove a crew from Ojuelegba can run VI's prestige contracts — and change who gets hired.
- *Ability:* **Prestige Access** — taxi/contract jobs pay premium; rival intimidation events resolve with dialogue options.
- *Visual:* Tailored cream blazer over crew tee, sleek bob, gold hoops; palette cream/gold.
- *Line:* "Darling, we don't beg for lanes. We become the lane."

### 5.3 Rivals — respected, never villains **[PROPOSED]**

- **CAPTAIN RAZAK & the Bridge Kings (Oshodi/VI):** Older, proud, believes respect is earned by never losing. Arc: learns the crew wins by lifting districts, becomes final-race honour opponent, then ally.
- **BLESSING "BLAZE" OKORO (Lekki):** Brilliant young racer, social-media famous, races for clout because nobody taught her another scoreboard. Arc: friendship rivalry; season-event co-host.
- **THE SYNDICATE OF SHORTCUTS (comic relief):** Three aunties who know every back street and charge in gossip, not OWO. They sell *knowledge* (shortcut reveals) — the game's best tutorial disguised as comedy.

**Antagonist principle:** The enemy is never a tribe, faith, gender, or neighbourhood. The enemies are traffic, rain, doubt, and one property developer (season arc) who wants to erase a market for a mall — beaten by community reputation, not violence.

### 5.4 Bond system **[PROPOSED]**

Each crew member: Bond 0–5, raised by doing their job family, choosing their dialogue, completing their personal quest (one per district). Bond unlocks: ability upgrades, outfit, a garage-corner scene, and their "signature job" (best mission in the game per character). No romance gating, no bond decay, no gifts-for-points grind — bond only grows.

---

## 6. Progression and economy

### 6.1 Progression tracks **[PROPOSED]**

| Track | Earned by | Unlocks | Cap philosophy |
|---|---|---|---|
| **Player Level** (XP) | Everything | Job tiers, vehicle classes | Fast early, steady later; never a wall |
| **District Reputation** (per district, 0–5 stars) | Jobs/help in that district | Crew recruit, garage, rival race, brightening | The real campaign progress |
| **Crew Bond** (0–5 each) | §5.4 | Abilities, scenes, signature jobs | Story-paced |
| **Vehicle Mastery** (per vehicle) | Clean driving in it | Handling perks, cosmetic slots | Skill, not spend |
| **Style** | Drifts, clean passes, photo spots | Outfits, paint, titles | Pure expression |

### 6.2 OWO economy **[PLANNED currency; numbers PROPOSED starting points for playtest, not promises]**

- **Sources:** jobs (primary, ~70%), story first-clears, daily board completion, weekly expedition, festival shifts. **Never** purchasable in a way that buys competitive power; if OWO packs ever exist, they are cosmetic-economy only and clearly labelled (see §9 — default answer is *no*).
- **Sinks:** vehicle purchase/upkeep, upgrades, garage, outfits/paint, shortcut knowledge, crew personal-quest contributions (e.g., Tayo's keke fund — spending that *means* something).
- **Balance targets:** first upgrade within 10 minutes; first vehicle owned (not borrowed) by end of district 2; a casual player (20 min/day) unlocks a district every 3–5 days; **no job ever pays less because you played yesterday**; prices shown before commitment; no repair-cost death spirals (damage caps at comfort/reputation, never bankruptcy).
- **World Quest coins** stay separate and equally fictional; no exchange rate, no conversion marketing.

### 6.3 Difficulty curve **[PROPOSED]**

- **District 1 (Ojuelegba):** wide roads, light traffic, generous timers — teach joy first. First race is winnable by finishing clean.
- **Districts 2–3:** route choice and timing matter; rain introduced as a *mood*, then a mechanic.
- **District 4 (Oshodi):** density peak — planning beats speed; assist options highlighted, not hidden.
- **Districts 5–6:** speed + precision + prestige pressure; mastery stars are the challenge, story completion stays accessible.
- **Assists (always free, never shamed):** steering assist, auto-brake, route line, timer +50%, traffic density slider, subtitle size, colour-blind-safe markers (shape + colour), one-hand control scheme. Difficulty is chosen per job (Story / Standard / Master) with rewards weighted to mastery *cosmetics*, not story access.
- **Failure design:** you arrive late, cargo gets rumpled, passengers grumble — you still get paid something, learn the route, and retry instantly. No lives, no game-over screen, no mockery.

---

## 7. Retention — daily, weekly, seasons (without dark patterns)

### 7.1 Daily **[PROPOSED]**

- **Route Board:** 3 jobs + 1 crew request, refreshed daily, completable in ~10 minutes; unfinished jobs simply refresh — no penalty, no red badges screaming.
- **Daily story crumb:** one 30-second crew scene/text thread. The hook is *people*, not points.
- **Streak, kindly:** consecutive days build a "Crew Morale" bonus (cosmetic + small OWO); missing a day pauses it; a free freeze is automatic once a week. Copy never guilts ("We missed you" → "Road dey here when you ready").
- **World Quest:** daily deck + trivia + city star progress in 2–5 minutes; same forgiving streak.

### 7.2 Weekly **[PROPOSED]**

- **Crew Final / Rival Rematch:** one showcase race or signature job, ghost times from friends optional.
- **Weekly Expedition (both games):** shared cooperative target; everyone who contributed gets the reward — no top-1%-only prizes.
- **Market Day / Rain Week modifiers:** world feels alive; modifiers change routes, not difficulty spikes.
- **Garage showcase:** cosmetic theme week (danfo slogan contest from approved tiles, photo mode prompts) — community creativity, moderated.

### 7.3 Seasons **[PROPOSED]**

- **Length:** 8 weeks, story-led (e.g., S1 *Find Your Lane* — district campaign; S2 *Festival Season* — defend the market from the developer; S3 *Island Lights* — VI prestige + night racing).
- **Season Pass (if monetised, §9):** free track for everyone with real rewards; paid track = cosmetics + story side-scenes only. No expiring purchased content — finish it next season, it waits for you.
- **Between seasons:** 1-week "rest week" with best-of jobs; no FOMO cliff.
- **World Quest mirrors the season** (same theme, city events), so web players feel included and OWO TÀ players get a daily companion.

### 7.4 Social (later, carefully) **[PLANNED only after single-player is stable]**

Ghost races and cooperative counters before any real-time multiplayer; friend crews with invite codes; no open chat for minors; leaderboards opt-in, friends-first, reset per season, and never tied to purchasable power.

---

## 8. Art, audio, and performance direction

- **[PLANNED]** Palette from the repo: night asphalt `#101820`, Lagos yellow `#FFC928`, street teal `#18B9A8`, signal coral `#F06A52`, warm cream `#FFF0D2`, city blue `#142638`. Stylised premium 3D, readable on mid-range Android.
- **[PROPOSED]** Silhouette-first characters/vehicles; district colour scripts; wet-asphalt reflections used sparingly (performance); signage original and funny; photo mode from day one of district slice (free marketing).
- **[PROPOSED]** Audio: original Afrobeats-inspired instrumental loops per district (licensed/commissioned properly, registered in the licence register), danfo/keke/okada engine signatures, market ambience, Pidgin barks with subtitles. Music is identity — budget for it before extra districts.
- **[PROPOSED] Performance targets (goals to verify on device, not claims):** 30 fps stable on mid-range Android, < 300 MB initial download with district packs optional, offline play for core jobs, battery-saver mode, full playability at low graphics without losing readability.

---

## 9. Monetisation — honest options **[PROPOSED; nothing here is implemented]**

**Principles:** free to play and free to finish the story; money buys expression and expansion, never power, never chance; prices plain; Nigerian pricing respected (naira pricing, low tiers, no dollar-only store); no ads forced into gameplay; no selling player data; children protected (no purchase prompts targeted at minors, parental gates).

| Option | What it is | Honest notes |
|---|---|---|
| **Cosmetic packs** | Outfits, Ankara patterns, danfo paint/slogans, garage decor, emotes | Best fit. Deterministic — you see exactly what you buy. |
| **Season Pass (paid track)** | Cosmetics + side-story scenes, completable anytime | Only if free track is genuinely good; never expires. |
| **District/Story expansions** | New district + crew member + arc, one fair price | Classic, respected; free players keep full base story. |
| **Supporter pack** | "Built in Nigeria" badge, credits name, art book, soundtrack | For diaspora/fans who want to fund the studio. |
| **Rewarded ads (optional, capped)** | Watch = small OWO/cosmetic token, max/day, never required, never during jobs | Only with ad partners appropriate for the audience; easy opt-out; measure harm to retention. |
| **Merch / soundtrack** | Crew tees, danfo-yellow gear, OST | Later; needs fulfilment partner — do not promise early. |

**Explicitly rejected:** loot boxes/gacha, pay-to-win boosts in competitive modes, energy timers, real-money earning/withdrawal claims, crypto/NFT anything, selling OWO as an "investment," fake scarcity countdowns, dark-pattern subscription traps. If a future partner demands these, the answer is no — that is the brand.

**Revenue honesty:** No income is guaranteed. Treat early revenue as validation money (device testing, music, one artist), not salary promises. Report numbers internally with the same proof standard as the games' marketing.

---

## 10. Roadmap — phases with exit gates

Aligned to the OWO TÀ repo roadmap; each phase ships only when its gate is *evidenced* (device test, screenshots, playtest notes), per repo rules.

| Phase | Deliverable | Exit gate (proof, not promises) |
|---|---|---|
| **0. Now** | World Quest prototype **[IMPLEMENTED]**; OWO TÀ foundation **[IMPLEMENTED]**; greybox PR #3 **[IN REVIEW]** | Bolaji installs/tests greybox APK on a physical phone; merge decision recorded |
| **1. World Quest Reborn (web)** | Repeatable daily deck, crew cards, city mastery, weekly expedition; sourced trivia expansion | 10 outside players return on day 2 without being asked; save migration tested |
| **2. First character (OWO TÀ Ph.003)** | One rigged/animated crew member (recommend Tayo) + character select | Real mesh/rig/animation inspected in Godot; runs on target phone |
| **3. District slice (Ph.004)** | Ojuelegba playable: traffic, pedestrians, keke + danfo, 6 jobs, 1 race, photo mode | A stranger finishes the slice unaided and can retell who Tayo is |
| **4. Progression (Ph.005)** | OWO economy, upgrades, customisation, bond v1, district reputation | Playtest economy: first upgrade <10 min, no grind wall in district 1–2 |
| **5. Campaign districts (Ph.006)** | Mushin → VI in unlock order, full crew, rival arcs, season 1 | Each district passes slice gate before the next starts |
| **6. Soft launch** | Android release, World Quest season tie-in, analytics (§11), support channel | Crash-free sessions + D7 retention measured before marketing spend |
| **7. Live seasons** | 8-week seasons, expansions, ghost races | Only with a sustainable update cadence; rest weeks honoured |

**Scope discipline:** one district excellent > six districts grey. Multiplayer, real-time anything, and account systems wait until single-player retention is proven.

---

## 11. Metrics — what to measure and what "good" looks like

Targets below are **hypotheses to test [PROPOSED]**, not forecasts. Instrument privacy-first: aggregate analytics, consent, no sale of data, minimal collection, clear privacy page before launch.

**North-star metric:** *Weekly crew stories completed* (players finishing a crew/rival story beat) — it captures fun + characters + return, not just time spent. Time-in-game alone is a vanity metric and an ethical risk.

| Area | Metrics | Early target / red flag |
|---|---|---|
| Activation | % finishing first job; time to first upgrade | >70% first job; upgrade <10 min. Red flag: tutorial abandonment |
| Retention | D1 / D7 / D30; weekly returning players | D1 ≥35%, D7 ≥15% (casual benchmark range). Red flag: D1 high, D7 collapse = loop ends |
| Loop health | Jobs/session; star distribution; retry rate after late arrival | Retry >50% = failure feels fair |
| Economy | OWO earned vs spent per day; time to first owned vehicle | Sinks ≈ sources ±20%; no hoarding, no starvation |
| Characters | Bond progression; favourite-crew survey; scene skip rate | Skip rate <30% = writing works |
| Difficulty | Completion by Story/Standard/Master; assist usage | Assist usage is success, not failure — track without judgement |
| Technical | Crash-free sessions, fps on target devices, download completion, battery drain | Crash-free >99%; 30 fps mid-range |
| Monetisation (later) | Conversion, ARPPU, refund rate, ad opt-in rate | Refunds/complaints near zero; revenue never bought with retention loss |
| Community | Photo-mode shares, slogan contest entries, World Quest→OWO TÀ click-through | Organic sharing > paid installs |

**Playtest cadence:** 5 players per slice (think-aloud), 20+ for retention reads, always including players on low-end Android and players who have never met Bolaji. Record what they *do*, not only what they say. Kill/pivot rule: if D7 stays under ~8% after two loop iterations, fix the loop before adding districts or monetisation.

---

## 12. Risks and open decisions for Bolaji

1. **Device proof pending:** greybox APK not yet owner-tested on a physical phone — Phase 0 gate before new scope.
2. **Art pipeline:** real 3D characters are the long pole (Blender rigging/animation). Decide: commission, partner, or learn — with licence register discipline either way.
3. **Music/voice:** original music is identity; VO optional. Decide budget order: music first.
4. **Names/tone approval:** crew names, lines, and district order in §5 are proposals — Bolaji's ear for Lagos authenticity is the final filter; consider a small Nigerian playtester panel for Pidgin/humour review.
5. **Monetisation timing:** default = launch free, cosmetics only after retention proof. Any earlier ask must pass §9 principles.
6. **World Quest hosting/accounts:** keep local-save honesty until cloud exists; never imply earnings or sync that isn't built.

---

*Proof, not promises — in the marketing, in the roadmap, and in this bible. Lagos no dey wait, but we ship what we can prove.*
