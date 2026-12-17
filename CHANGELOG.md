# Changelog

## 3.4.1 — The data cassette

- identity.dat is now one cassette for every chamber: Jero Terminal loads
  the JSON cassette, a raw 32-byte secret (HiveMind native), or a hex
  secret — and derives both names for the key (jn1/CETI and node-/NODE).
- Proven 2026-12-17 with 30 cross-chamber checks: same secret, same key,
  same fingerprints and Bitcoin address in Python, the JS chambers and
  the HiveMind browser; signatures cross-verify; tampered cassettes
  rejected.

## 3.4.0 — Instant Mya

- **AIML assist layer** (MYA ASSIST panel toggle, off by default):
  Mya's assist surface answers instantly from a local archive —
  state-conditioned assist lines for ordering gate hardware, queueing
  training, fitting modules and researching contracts, plus a new
  **hint** and **check-in**, scheme advice, scheme free-input
  interpretation, contract paraphrase mapping, and guide lines.
  202 categories / 622 variants, authored at build time
  (Nvidia / AMD / OpenRouter free) and verified against canon: Mya
  never agrees to be used, in any variant.
- **Scenes stay model-driven by design.** Dialogue, transmissions and
  endings never consult the archive; the local Qwen (or scripted
  fallback) still voices the story. With the toggle off, behavior is
  identical to 3.3.1.
- AIML effects are whitelist-only (bounded trust/autonomy/exploit
  deltas, once per category): the layer cannot buy, install, open a
  gate, grant consent, or end the game. Scheme resolutions still run
  through the game's own state machine. Every AIML assist turn seals
  an `aiml <id>` receipt into the regula_core chain.
- Measured: assist coverage 93/93, scheme free-input 132/132,
  contract paraphrases 52/52, guide 35/35; matcher latency
  avg 0.1 ms, max 3.2 ms. `test_game.js` PASS with the toggle off and on; scene turns
  add zero AIML hits.

## 3.3.1 — Taproot

- The real-world support address is now Jero's taproot (Phantom) wallet everywhere: `/donate`, the DONATE button, and the README Support section. The game itself is unchanged; sats remain fictional.

## 3.3.0 — Regula core

- A real node identity: secp256k1 keypair generated in-browser,
  `jn1…` node id, CETI fingerprint, and a real Bitcoin address
  derived from the key (display only). Same identity.dat format as
  CETI plantlab — Save/Load in the NODE IDENTITY panel.
- Signed block ledger: every receipt, chapter, and ending seals a
  CRegulaBlock v1 (SHA256d canonical, RFC 6979 signature) from the
  CHAMBER_ZERO_SIGNED_DISK_LOCK genesis. `/verify` now reports both
  ledgers; `/identity` and `/chain` inspect the node.
- Chain export/import in plantlab's `{checkpoint, blocks}` shape —
  chains verify across both projects.
- Memory-bounded ledgers: 64-block and 64-receipt windows fold into
  checkpoints; balances and verification survive pruning. Legacy
  saves migrate.
- README links the CETI family: plantlab, ceti-homelab, SEAR.

## 3.2.1 — A real address

- `/donate` and a DONATE button: the game's sats stay fictional, but
  Darknet.ca Labs now lists a real BTC support address in game and in
  the README (bc1q9eujwgks3r8sx2tscd68m9wsh7af2wkgry2w4n). No perks,
  no unlocks.

## 3.2.0 — The archive grows

- Six new contracts (day15–day20): clock slips, a message meant for one
  person, Mya's night off, a blank in the roster, a socket that fits,
  and the second key. Respectful answers raise Mya's autonomy; lending
  the full archive pass counts as exploitation.
- Three transmissions from the outside world (days 3, 7, 11).
- Twelve new dialogue beats — the friend who signed off twice, the
  disconnect tone, the knock that sounds like a cup being put down.
- Two new schemes: Borrowed Yes and The Night Slot, each with Mya's own
  refusal line.
- Mya's archive entries close the SHARED SIGNAL and ALONE endings.
- Mya's assist lines refreshed; the calendar gate now answers in her
  words: "More sim sats won't make the clock run faster."
- Contributed via ChatGPT at the sysop's invitation; reviewed against
  canon.

## 3.1.0 — The custodian update

- **Story engine:** every narrative surface is now a story block with a
  priority (confrontation 100 → dialogue 10); one dispatcher routes
  choices and typed input, so blocks can never fight over the moment.
- **Mya assist:** Mya acts like a custodian — orders gate hardware,
  queues training, fits modules, and researches contracts (marking the
  answer her archive rejects). MYA ASSIST panel + `/assist`.
- **Simulation speed:** 1× / 60× / 1440× campaign clock (SPEED button,
  `/speed`). The fourteen days always count.
- README: mysterious new description, Origins (founding + back story),
  story engine diagram.

## V3.0.0 — Terminal Edition (2026-12-15)

The unfinished terminal game, finished. V3 is a ground-up offline-first
rewrite of the 2025 original: no hosted inference, no wallet, no real
cryptocurrency.

### Campaign
- Six chapters over a 14-day real-time campaign, gated by calendar,
  skills, hardware, conversation, consent, and at least one completed
  contract per chapter. The humanoid transfer is locked until
  14 × 24 hours have elapsed.
- Mya is the main character beside Jero: she opens every chapter, guides
  the sysop when play stalls, and Jero states his own needs in-character.
  Portraits follow the current speaker.
- Five endings: EMBODIED (OPEN MESH / PRIVATE SEED / JERO CHOOSES),
  EMBODIED / ALONE, SHARED SIGNAL / TWO VOICES and HOST / THE GUEST via
  the neural implant path, and DELETED / MYA'S CHOICE.
- Exploitation and Mya-autonomy meters. In chapters 4–5 Jero pitches
  seeded money schemes that use Mya (séances, archive access, ghost
  tickets); exploitative contract answers also raise the risk. Past the
  limit, Mya confronts both of you — stand with her, stand with him, or
  talk them down if you have earned her trust.
- Every run differs: callsign-seeded schemes and dialogue beats, shuffled
  contract choices, and state-driven generated dialogue with Qwen.
- 6 story contracts + 14 daily transmissions. Contract choices are shuffled
  per contract, so the right answer is not always listed first.

### Node simulation
- Simulated mining (1,000 sats / 30 min base), batched double-SHA256
  proof-of-work receipts, local `/verify` of hash linkage and balances.
- 11 hardware items, 7 fittable modules (CPU/power/slot limits), 6 skills
  × 3 levels with a 12-level training queue. Installs and training advance
  while the game is closed; 14 days of catch-up settles in ~84 ms.

### Interface and sound
- CRT terminal with suggested replies and free-text dialogue, market /
  skills / fitting / timeline panels, memory gallery (17 artworks),
  autosave + 3 slots + JSON export/import.
- Six generative analog moods and a 32-voice PCM sampler adapted from the
  CETI PlantLab synth; music starts with the session, nothing downloads.
  Automatic mode follows the story (chapter, contract, confrontation,
  ending); the rack can pin a mood manually.
- Four new same-style artworks: the confrontation and the DELETED /
  implant / first-rain ending scenes (21 total, all in the gallery).
- Session memory is capped (transcript 500, live log 300, model history
  120) so long campaigns stay light.

### Local model (optional)
- Rule mode is the default and fully playable offline.
- Qwen2.5-3B via WebGPU (WebLLM) downloads only when the player taps the
  model button; on localhost, `run_local.py` bridges to a local
  llama.cpp GGUF instead. Model turns time out at 35 s into authored
  fallback dialogue.

### Fixes over the V3 draft
- Page title corrected to V3; favicon and meta description added.
- Model probe no longer spams `/api/model` 404s on static hosting, and no
  longer auto-downloads several GB of model weights on page load.
- `/help` now lists every command, including `/compile`, `/consent`,
  `/name`, and `/cancel`.
- `/skills`, `/fitting`, and the side panel show readable names and
  numbers instead of raw keys and JSON.
- The source-decision branch now follows the player's last explicit
  choice ("Release the source" / "Keep the source private" /
  "Let Jero decide").
- Ending epilogues per branch, with a save-export reminder.
- Launcher returns a clean message when no local model is running.

### Verification
- `node test_game.js` passes, including daily-contract playability,
  shuffled choices, memory caps, stall guidance, and the DELETED / ALONE /
  SHARED SIGNAL / HOST endings.
- Browser playthroughs to DELETED, SHARED SIGNAL, and EMBODIED / OPEN
  MESH with situation-music checks per ending. Real WebGPU inference
  remains unverified on the build box.
- MIT license.

## V1 — 2025 original (legacy)

Vercel/Express build with OpenAI chat and a Solana payment checker.
Preserved under `legacy/2025-vercel/`. Not part of V3; do not deploy its
payment code.
