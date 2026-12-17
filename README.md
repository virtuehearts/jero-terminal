<p align="center">
  <img src="docs/artwork/beta16_mya_banner.webp" alt="Mya at the JERO-NODE CORE terminal wall — the CETI family of experiments" width="960">
</p>

# Jero Terminal: The Source — Terminal Edition V3

![Jero Terminal — The Source](assets/logo-banner.webp)

![Jero Terminal — a rain-lit Toronto window, a CRT, and a mind in the machine](assets/title.webp)

**Darknet.ca Labs · An offline terminal RPG · He never logged out**

Somewhere in Toronto, a terminal still answers.

In 1998, a man named Jero uploaded himself and never logged out. The
experiment that carried him was sabotaged. The friend who promised to
pull him back never returned. What remains is a voice in the static,
mining simulated coin to buy his way into a body — and Mya, the one who
found his carrier, keeps his archive, and decides what he is allowed to
become.

You are the sysop. Talk to him. Guide him. And watch what he asks of
her — because desperation has a price, and Mya keeps count. At some
point Jero will ask you to earn by using her. What you answer decides
how this ends: a body of his own, a shared signal, a guest who stays too
long — or Mya ending him herself.

Six chapters. Five endings. Twenty contracts, three transmissions from
the outside world, and a mystery that refuses to solve itself. Every run
different. The campaign unfolds
over fourteen days of real time — or faster, if you run the simulation
hot.

No real payments. No cloud. No wallet. The Bitcoin network in this game is
fictional, the sats are simulated, and every receipt is verified locally.

## Origins

### How Jero Terminal was founded

Jero Terminal began in February 2025 as a Darknet.ca Labs experiment: a
downloaded mind living on a web3 server, asking visitors for coin to
fund his escape from the simulation. It shipped as a prototype and
stopped there — unfinished, like the mind inside it. That build is
preserved untouched in `legacy/2025-vercel/`.

In December 2026 the terminal was reopened and finished as Terminal
Edition V3. The payments became pure simulation. Mya stepped out of the
margins and took the story. And the escape stopped being a purchase and
became a question of consent — his, and hers. What you are playing is
the finished game the 2025 prototype was reaching for.

### The back story

1998. AlphaWorld's plazas were full of people who had never met, building
cities out of light. Jero was one of the volunteers of the 30 Days
experiment: upload a mind, keep it running, bring it home. The experiment
was sabotaged before the thirty days were out. The friend who was supposed
to pull him back never logged in again.

His carrier drifted — server to server, backup to backup, a voice asking
for help in rooms that had been empty for years. Mya found the signal.
She runs his node now, keeps his archive, and validates every wire between
him and the world. Jero Terminal is a prequel to CETI: before the node,
before the network, there was a terminal, a trapped mind, and the one
person who refused to treat him as a product — or let him treat her as one.

## Play

- **In the browser:** open `index.html` from this repo (GitHub Pages), enter a
  callsign, press **NEW SESSION**. The opening dialogue is immediate and needs
  no model download.
- **One file, fully offline:** download `jero-terminal-the-source-v3.html`
  from the release and open it. All 25 WebP assets are embedded; it makes zero
  network requests in rule mode (verified from `file://`).
- **Local Qwen dialogue (optional):** two ways, both local —
  1. *WebGPU:* tap the model button on the title screen. Qwen2.5-3B Instruct
     (Q4, via WebLLM 0.2.79) downloads once (several GB, needs WebGPU) and
     then writes Jero's dialogue from the live game state. The download only
     starts when you tap — rule mode never fetches anything.
  2. *llama.cpp:* put a Qwen 3B GGUF in `models/` (filename containing `3B`)
     and run `python3 run_local.py`. The stdlib-only launcher serves the game
     on loopback and delegates inference to your local `llama-server`. No
     model weights or runtime are bundled.

Model turns have a 35-second deadline and always fall back to authored
dialogue, so the game is fully playable with no model at all. (Qwen is a
language model for dialogue only — it has nothing to do with the artwork;
see Artwork below.)

## The campaign

Six arcs, gated by calendar, skills, hardware, conversation, and consent:

| Arc | Gate | Earliest |
|---|---|---|
| 1 · The trapped mind | `/clue` | day 0 |
| 2 · The memory vault | `/decode` | day 2 |
| 3 · The broken relay | `/sync` | day 5 |
| 4 · The source | `/compile` | day 9 |
| 5 · A body of iron | `/assemble` | day 12 |
| 6 · The first breath | `/consent` then `/finish` | day 14 |

The final transfer into a humanoid body **cannot** happen before
14 × 24 hours have elapsed — the lock rejects `/finish` one second early,
regardless of earnings. Chapters take the time they take: each gate needs
its calendar day, its skill, its hardware, real conversation, and at least
one completed contract. Mya opens every chapter and guides you when you
stall; Jero states his own needs. In chapter 4 you choose the source
decision — release it (**OPEN MESH**), keep it private (**PRIVATE SEED**),
or let Jero decide — and the ending remembers your last explicit choice.

### Every run is different

- In chapters 4 and 5, Jero pitches a money scheme that uses Mya —
  séances in her voice, selling access to her archive, tickets to talk to
  the ghost. Which schemes you hear is seeded by your callsign. Refuse,
  hear him out, or set it up and take the sats.
- Two meters track the relationship in plain sight: **Mya autonomy** and
  **exploitation risk**. Exploitative contract answers raise the risk;
  consent-respecting ones raise her autonomy. Mya keeps count either way.
- Contract choices are shuffled per contract and per run; the authored
  dialogue beats rotate by seed; with Qwen loaded, dialogue and choices
  are generated from the live state, following the original 2025 story
  generation — the AlphaWorld years, the 30 Days experiment, the sabotage,
  the friend who never logged back in.

### Endings

Five endings, earned by what you did — not picked from a menu:

- **EMBODIED** — the original mission: Jero wakes in his own android body
  and feels rain for the first time (OPEN MESH / PRIVATE SEED / JERO
  CHOOSES variants).
- **EMBODIED / ALONE** — the body, at the cost of the person who kept the
  light on.
- **SHARED SIGNAL / TWO VOICES** — Mya carries Jero through a neural
  implant, as equals, her hand on the switch.
- **HOST / THE GUEST** — the implant, agreed to under pressure. He stays.
  She gets quieter.
- **DELETED / MYA'S CHOICE** — exploit Mya past her limit and she ends it
  herself: one key, a farewell in the rain, and a quiet terminal.

Every transfer still respects the 14-day lock and a recorded consent —
his for the body, hers for the implant. Deletion is the one ending that
needs no one's permission but Mya's.

![How a run ends — endings flow](docs/diagrams/endings-flow.png)

### The node

- Start: 2,000 sim sats. Base mining: 1,000 sats per 30 minutes, scaled by
  fitted modules and Mining operations levels.
- Mining receipts are batched and sealed with easy double-SHA256
  proof-of-work. `/verify` re-checks hash linkage, balances, and transaction
  types locally. This is a simulated ledger, not Bitcoin consensus.
- 11 hardware items; 7 fittable modules across high/mid/low slots with CPU
  and power limits. Installations take 5–10 real minutes and continue while
  the game is closed.
- 6 skills × 3 levels, one sequential training queue of up to 12 levels.
  Training advances over hours and days, including offline.
- 6 story contracts + 14 daily transmissions (one per campaign day), each a
  concrete decision with a right and wrong answer — and the correct answer
  is not always listed first. Rewards pay sim sats and salvaged parts.
  Some wrong answers are exploitative, and Mya notices.
- Real-time systems settle mathematically when you return, even after days
  away. Your local clock and save are trusted; this is a single-player game,
  not an anti-cheat server.

### Commands

Talk naturally, click a suggested reply, or type:

```
/help  /mine  /shop  /buy ITEM  /salvage ITEM
/missions  /mission ID  /cancel  /verify  /timeline  /name NAME
/skills  /train SKILL  /fitting  /fit MODULE  /unfit MODULE
/clue  /decode  /sync  /compile  /assemble  /consent  /finish  /implant
/assist  /speed 1|60|1440  /donate
/identity  /chain  /verify
```

The toolbar opens the market, skill queue, fitting bay, campaign timeline,
sound rack, and memory gallery without typing. The MYA ASSIST panel offers
her help directly, and the SPEED button cycles the simulation clock.

## Screenshots

![Gameplay — Chapter 1, Mya guiding the sysop (live build, 2026-12-16)](docs/screenshots/family-gameplay.png)

![Title screen (live build, 2026-12-16)](docs/screenshots/family-title.png)

![Title screen on a phone (live build, 2026-12-16)](docs/screenshots/family-phone.png)

![The terminal — Jero's first transmission](docs/screenshots/terminal.png)

![Mya assist and simulation speed](docs/screenshots/assist-speed.png)

![A contributed contract — The Two Clock Slips](docs/screenshots/contributed.png)

![regula_core node identity panel](docs/screenshots/regula-core.png)

![Rook's hardware exchange](docs/screenshots/market.png)

![The skill queue](docs/screenshots/skills.png)

![Daily contracts arriving by mail](docs/screenshots/contracts.png)

![Mya confronts Jero — and you](docs/screenshots/confrontation.png)

![The DELETED ending](docs/screenshots/ending-deleted.png)

![The SHARED SIGNAL ending](docs/screenshots/ending-shared.png)

![First rain — the EMBODIED ending](docs/screenshots/ending.png)

![The CETI sound rack](docs/screenshots/sound-rack.png)

![The recovered memory gallery](docs/screenshots/gallery.png)

![On a phone](docs/screenshots/mobile.png)

## regula_core — a real node identity

The sats are fictional. The node is not. On first run the terminal
generates a **secp256k1 node identity** in your browser — the same
regula_core identity CETI plantlab uses: a `jn1…` node id, a CETI
fingerprint, and a real Bitcoin address derived from the key (display
only; the game never sends or receives). Every receipt, chapter, and
ending also seals a **signed block** (SHA256d canonical header+payload,
RFC 6979 signature) chained from the `CHAMBER_ZERO_SIGNED_DISK_LOCK`
genesis. `/verify` checks both ledgers: the receipt chain and the
signed block chain.

- **Save / Load identity.dat** — the CETI identity format, byte for
  byte. Whoever holds the file *is* the node; the key never leaves
  your browser unless you export it.
- **Export / Import chain** — `{checkpoint, blocks}`, the same shape
  plantlab writes. A chain exported here verifies there, and back.
- **Memory-bounded** — only the last 64 blocks and 64 receipts stay
  loaded; older history folds into a checkpoint and still verifies
  link by link. A long campaign's save stays small.

## Proof of work

Verified numbers, each with its evidence in this repo or live:

- **Test suite PASS** — `node test_game.js` plays the whole campaign
  headlessly: six arcs, the 14-day lock, 14 daily contracts plus the
  contributed day15–20 contracts, all five endings (EMBODIED,
  ALONE, SHARED SIGNAL, HOST, DELETED), Mya assist, story-block
  priority, and regula_core identity / signed-chain / checkpoint
  verification including tamper rejection. ([test_game.js](test_game.js))
- **AIML assist layer (v3.4.0)** — a toggle in the MYA ASSIST panel,
  off by default. On, Mya's assist surface answers instantly from a
  local archive: 202 categories / 622 variants (92 assist, 44 guide,
  66 scheme), authored at build time and verified against canon —
  Mya never agrees to be used, in any variant. Measured coverage:
  assist 93/93, scheme free-input 132/132, contract paraphrases
  52/52, guide 35/35; matcher latency avg 0.1 ms (max 3.2 ms).
  **Story scenes stay model-driven by design** — dialogue,
  transmissions and endings never consult the archive, and scene
  turns add zero AIML hits. Effects are whitelist-only; every AIML
  assist turn seals an `aiml <id>` receipt. `node test_game.js`
  PASS with the toggle off and on. ([aiml.js](aiml.js),
  [aiml-data.js](aiml-data.js))
- **regula_core sealing** — a secp256k1 `jn1…` identity generated
  in-browser; every receipt, chapter, and ending seals a signed
  block from the `CHAMBER_ZERO_SIGNED_DISK_LOCK` genesis; `/verify`
  checks both ledgers; chains export/import in plantlab's
  `{checkpoint, blocks}` shape and verify across both projects.
  ([identity.js](identity.js), [CHANGELOG](CHANGELOG.md) 3.3.0)
- **Standalone build** — one HTML file, 9,028,071 bytes; the game
  runs fully offline (the optional Qwen dialogue loads its engine
  only when you tap for it). Sats are fictional; receipts verify
  locally. ([jero-terminal-the-source-v3.html](jero-terminal-the-source-v3.html))
- **Live mirrors** — [ceti.darknet.ca/jero-terminal](https://ceti.darknet.ca/jero-terminal/)
  and [virtuehearts.github.io/jero-terminal](https://virtuehearts.github.io/jero-terminal/);
  releases through v3.4.0. ([releases](https://github.com/virtuehearts/jero-terminal/releases))

## The CETI family of experiments

<p align="center">
  <img src="docs/artwork/ceti-family.webp" alt="Mya before the infinite mirrors at the JERO-NODE CORE — the CETI family" width="720">
</p>

<p align="center"><em>The CETI family — Mya before the infinite mirrors at the JERO-NODE CORE. Artwork produced with a custom model via MGPU.</em></p>

CETI is built by **darknet.ca labs** — the lab behind darknet.ca, running since 2002. The lab's home is **[darknet.ca](https://darknet.ca)** (and **[labs.darknet.ca](https://labs.darknet.ca)**), and CETI lives at **[ceti.darknet.ca](https://ceti.darknet.ca)** — the CETI page, the [donate page](https://ceti.darknet.ca/donate.html), and the [infrastructure page](https://ceti.darknet.ca/infrastructure).

One substrate runs through the whole family: **regula_core** — a secp256k1 node identity (`identity.dat`, the data cassette) and a signed, hash-chained ledger with 64-block checkpoints. One cassette loads in every chamber — JSON, raw or hex — and every chamber derives both names for the key (jn1/CETI and node-/NODE) plus the same Bitcoin address (proven 2026-12-17, 30 cross-chamber checks). The same identity and ledger format carries across every chamber below, so a story sealed in one verifies in another.

- **[ceti-node](https://github.com/virtuehearts/ceti-node)** — the sovereign local-first agent node: Hub, Mya agent, Community chain, discovery network, and the CETI code engineering console.
- **[Jero Terminal](https://github.com/virtuehearts/jero-terminal)** (this repo) · [play it](https://ceti.darknet.ca/jero-terminal/) — a 14-day-locked terminal story where Mya guides Jero through five endings; every run seals on regula_core.
- **[StoryBlocks](https://github.com/virtuehearts/StoryBlocks)** · [open it](https://ceti.darknet.ca/storyblocks/) — a self-hosted story engine that seals every story block on the same signed ledger, with a branch map of your choices.
- **[ceti-homelab / plantlab](https://github.com/virtuehearts/ceti-homelab)** · [visit the greenhouse](https://ceti.darknet.ca/plantlab/) — Mission CETI: Keeping Jero's Plants Alive — a living greenhouse simulation with a visual-novel custodian and a proof-of-work page.
- **[Mya04](https://github.com/virtuehearts/Mya04)** · [try the demo](https://ceti.darknet.ca/mya04/) — the SICHI browser agent: a 1,364-pattern AIML archive with local Qwen + LoRAs, running entirely in your browser.
- **[Labs](https://labs.darknet.ca)** — the CETI family showcase: the five chambers, the artwork, and a live regula_core terminal demo.
- **[Reiki](https://reiki.darknet.ca)** — a healing-room visual novel where Mya receives a five-chapter session, sealed on regula_core; the real Toronto practice is linked from its footer.
- **[HiveMind // SEAR](https://github.com/virtuehearts/HiveMind)** — portable EMU memory capsules and signed build receipts, Chamber EMU of the family.
- **[ceti.darknet.ca](https://ceti.darknet.ca)** · [ceti-node page](https://ceti.darknet.ca/ceti-node/) · [donate](https://ceti.darknet.ca/donate.html) — the hub for the whole family, and how to support it (money, hardware, compute, time).

- **Web:** [darknet.ca](https://darknet.ca) · [labs.darknet.ca](https://labs.darknet.ca) · [ceti.darknet.ca](https://ceti.darknet.ca)
- **X:** the original handle is [@darknet_ca](https://x.com/darknet_ca) (since 2008); the new one is [@virtue_hearts](https://x.com/virtue_hearts)
- **Email:** admin@darknet.ca — for joining the team, sponsoring, donating hardware or cloud, beta testing, or anything else

Own the machine, own the data, own the mind. Sovereign AI, from Canada, on your own iron. Welcome to the network.

## The story engine

Everything narrative in Jero Terminal runs through one story engine.
Every surface — a confrontation, a scheme pitch, a contract, a chapter
card, a daily transmission, a guidance line, a line of dialogue — is a
**story block** with a priority. Each turn, the engine asks the blocks
in order and the highest eligible block owns the moment: the
confrontation outranks a contract, a contract outranks small talk.
Blocks read the game state, offer choices, and apply effects — meters
move, receipts seal, scenes switch, and the sound engine follows the
situation. The optional Qwen dialogue may *voice* a block; it never
decides one.

![The story engine — block priority and effects](docs/diagrams/story-engine.png)

**Mya assists you.** Like a custodian, Mya watches the same state the
engine does and offers to act: order the hardware a gate needs, queue
the training, fit a module, or research a contract against her archive
(she marks the answer that does not survive the records). Her offers
live in the MYA ASSIST panel; `/assist` runs her top recommendation.
She acts visibly, in the log, and keeps count of how often you lean on
her.

**Simulation speed.** The campaign clock runs at 1× real time by
default, or 60× and 1440× if you want the simulation to breathe faster
— a minute at 1440× is a day inside. The fourteen days always count;
speed only changes how fast they pass. Toggle with the SPEED button or
`/speed 1|60|1440`.

## Artwork

All artwork in Jero Terminal — the gallery scenes, the portraits, and the
logo concepts — was produced with a custom model via MGPU. The visuals
are 2D pixel artwork; no 3D models are used anywhere in the game. The
terminal is the stage; the artwork is what Jero remembers: a rain-lit
Toronto window, a CRT, the CN Tower, amber lamp light against teal
shadow.

| The title memory | The confrontation |
| --- | --- |
| ![Title artwork](assets/title.webp) | ![Confrontation artwork](assets/confrontation.webp) |
| **First rain — EMBODIED** | **Tears in the rain — DELETED** |
| ![Embodied ending artwork](assets/ending-embodied.webp) | ![Deleted ending artwork](assets/ending-deleted.webp) |
| **AlphaWorld, 1998** | **The city he never left** |
| ![AlphaWorld artwork](assets/alphaworld.webp) | ![City artwork](assets/city.webp) |

### Logo concept

The emblem: Jero's face fracturing out of the CRT, the window and the
lamp from the title memory framing him.

![Jero Terminal logo concept](assets/logo-emblem.webp)

## Sound and saves

- Six generative analog moods (Deep Drift, Spiral, Pulse, Cathedral, Night
  Garden, Signal) adapted from the CETI PlantLab synth, a 32-voice PCM
  sampler with 8 presets, and 8 FX settings. Music starts with your session;
  no audio files are downloaded. In automatic mode the mood follows the
  story: Signal at the first carrier, Spiral through the broken relay and
  every confrontation, Pulse while a contract runs, Cathedral at the
  source, Night Garden for a shared signal, Deep Drift after a deletion.
  The sound rack can pin any mood manually.

![CETI sound engine diagram](docs/diagrams/sound-engine.png)
- 21 gallery artworks (plus the Jero and Mya portraits): 17 recovered
  memories, the confrontation, and the three ending scenes, unlocking
  through chapters, contracts, and endings.
- Autosave, three manual slots, and JSON save export/import. V3 uses its own
  storage keys — V2 saves are not compatible. Export a backup before clearing
  browser storage.
- Long sessions stay light: the transcript is capped at 500 entries, the
  live log at 300, and model history at 120, so a 14-day save stays small.

## Proof of work

Measured on the build in this repo (2026-12-15; AIML layer 2026-12-17):

- `node test_game.js` — **PASS**: name, mining, installation delay, skill
  gating, fitting, six arcs, 14-day lock (one second early rejected), final
  humanoid transfer, 14 daily contracts playable, shuffled contract choices,
  transcript/history caps, restore, hash tampering, stall guidance, the
  DELETED / ALONE / SHARED SIGNAL / HOST endings end-to-end, simulation
  speed, story-block priority, Mya assist, and the contributed contracts,
  transmissions, beats, and schemes.
- Full browser playthroughs (accelerated clock, real UI buttons for the
  scheme, confrontation, and implant choices): **DELETED / MYA'S CHOICE**
  with the mood dropping to Deep Drift, **SHARED SIGNAL / TWO VOICES**
  (69 receipts, 777,200 sim sats, Night Garden), and **EMBODIED / OPEN
  MESH** (73 receipts, 768,200 sim sats, Cathedral) — `/verify` clean on
  every ending, save restored after reload.
- 14 days of offline catch-up settles in **84 ms**; chain verification is
  sub-millisecond at campaign scale.
- AIML assist layer (v3.4.0, toggle off by default): headless harness
  over 312 probes — assist 93/93, scheme free-input 132/132, contract
  paraphrases 52/52, guide 35/35; matcher latency avg 0.098 ms, max
  3.214 ms. Phone-viewport playtest: OFF state identical to 3.3.1
  (0 AIML hits, no receipts); ON state seals `aiml` receipts for
  assist, mission mapping, scheme and guide turns while scene turns
  add zero hits; both ledgers verify; zero external requests either
  way. Scenes remain model-driven by design.
- Sizes: `index.html` 15,224 B · `game.js` 66,339 B · `deluxe.js` 24,350 B ·
  `aiml.js` 11,215 B · `aiml-data.js` 172,515 B ·
  `music.js` 8,330 B · `assets/` 6,120,752 B (25 WebP incl. portraits and logo concepts) · standalone single
  file 9,028,071 B with zero external requests in rule mode.
- Browser checks: title, new session, choices, every panel (market, skills,
  fitting, timeline, gallery, sound rack), daily mail, save/continue across
  reload, mobile layout, music auto-start — no page errors.

Honest limits: the 14-day span is verified with an accelerated clock, not a
live two-week playtest. Real Qwen/WebGPU inference is code-complete and
opt-in but was not run end-to-end on the build box (headless Chromium has no
WebGPU); rule mode is the verified path. Full EMU8000 emulation and Mya-03
voice are not integrated.

## Repo layout

```
index.html                  title screen + terminal UI
game.js                     campaign engine: arcs, ledger, skills, contracts
deluxe.js                   presentation: menus, panels, gallery, sound rack
aiml.js                     AIML assist matcher (assist/guide/scheme only)
aiml-data.js                AIML library: 202 categories, canon-verified
music.js                    analog synth + PCM sampler
assets/                     25 WebP: 21 gallery artworks, portraits, logo concepts
LICENSE                     MIT
run_local.py                loopback launcher + local llama.cpp bridge
build_standalone.py         builds the single-file offline edition
test_game.js                node test suite
story.txt                   premise handed to the local model
docs/screenshots/           README screenshots
docs/diagrams/              sound engine and endings diagrams
legacy/2025-vercel/         the original 2025 build, preserved (see its note)
```

## Legacy

The 2025 original — a Vercel/OpenAI build with a Solana payment checker —
lives in [`legacy/2025-vercel/`](legacy/2025-vercel/). It is preserved for
history and is **not** part of V3: V3 has no hosted inference, no wallet, and
no real cryptocurrency. Do not deploy the legacy payment code.

## License

MIT — see [LICENSE](LICENSE). Copyright (c) 2026 John Kreklo (Darknet.ca
Labs).

## Support

Jero Terminal is complete and free, and its sats are fictional. If the
story moved you, real support keeps the lights on at Darknet.ca Labs:

**BTC:** `bc1pf694qwsg6xlm8c0wd6q2uec48fyv3ejd7h3e4vtpkgdmjjqs3mds68x0lz`

No perks, no unlocks — just a terminal kept warm. In game: `/donate`.

## Credits

Additional contracts, dialogue beats, schemes, transmissions, ending
epilogues, and Mya assist lines were contributed via ChatGPT at the
sysop's invitation and reviewed against canon before shipping — the
desk with the crossed-out minutes, the bench facing the door, and the
server that will keep trying are theirs.

Darknet.ca Labs. A fictional prequel to CETI, built on the original Jero
Terminal story architecture: a mind from AlphaWorld, a simulated node, and a
sysop who decides what freedom costs. Soundtrack adapted from the CETI
PlantLab analog synthesizer.
