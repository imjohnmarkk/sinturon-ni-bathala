# Culture Guide — Sinturon ni Bathala

**For:** whoever writes copy, prompts art, or edits the interface. **Setting:** one fictional Filipino barangay, New Year's Eve, night. **Budget:** no new 3D models, screens, or controls.

**How marks are used**

- **[Grounded]** — follows [`CULTURAL_RESEARCH.md`](CULTURAL_RESEARCH.md), which holds the opened source links. I did not re-fetch or add any URLs.
- **[Draft]** — original copy or art direction. Not native-speaker-tested, not playtested.
- **[Unsure]** — a specific open question; see the note where it appears.
- **[Code-read only]** — seen by reading current `src/`, not browser-tested.

---

## 1. Night-street photo: 8 recognizable details

Keep these as ordinary street texture, not a costume parade. Five are already visible in `public/assets/environments/barangay.jpg`; the last three are small additions.

| # | Detail | Put it in the frame like this | Caution |
|---|---|---|---|
| 1 | **Banderitas** | Triangle pennants strung gate-to-gate overhead, slightly sagging or uneven. | Already in the current photo. Ordinary street/fiesta decor, not New Year-only. No real logos or names. |
| 2 | **Sari-sari** | Home-window store on the right: hand-painted sign, grille or screen, jars/sachets, warm bulb, goods in small units. | Already in the current photo. Should read as a neighbor's window, not a convenience-store aisle. No real brands. |
| 3 | **Tricycle** | Motorcycle with sidecar parked at an angle near the store or corner, one lamp or reflector. | Already in the current photo. Not a jeepney. No route codes or real TODA names. |
| 4 | **Wires** | Tangled service drops sagging across the upper frame from a post to roofs, behind the pennants. | Already in the current photo. Plausible urban texture, not a claim about every barangay. |
| 5 | **Lanterns** | Hanging lights still up after Christmas, ideally with one simple five-point **parol**. | Already present as round red lanterns in the current photo. See **[Unsure]** below. |
| 6 | **Monobloc chairs** | Two or three white plastic chairs by a gate, or a short stack with a bag on top. | Very legible; reads as borrowed/gathering furniture. Generic, no brand marks. |
| 7 | **Videoke speaker + mic** | A box speaker on a plastic chair at a porch, a wired mic beside it; no lyric screen, no song text. | Adds New Year noise without a new prop budget. Volume rules and curfews vary by locality, so keep the joke neighborly, not "anything goes." |
| 8 | **Barangay loudspeaker** | One or two horn speakers on a pole/post near the store or hall; optional small hand-lettered notice, no real names. | Civic-reminder texture. **[Unsure]** "bandillo" is a real term, but local usage varies; don't print the label if unsure. |

**[Unsure] Lantern read:** the current photo's round red lanterns read pan-Asian/Chinese more than Filipino *parol*. If one visual can change, make one lantern a simple five-point star parol. I have not tested whether the round lanterns confuse the target audience.

**[Unsure / art check]** The chairs, videoke setup, and horn speaker are plausible separately and together, but I have not seen them composited into the existing photo. Keep them small and let the photograph stay a photograph.

**One-frame recipe:** wet narrow street at night; banderitas and sagging wires overhead; one parol lit; sari-sari glowing on the right; tricycle parked in front; monobloc chairs and a speaker/mic on a porch; horn speaker on a post. **No fruit bowl, feast table, or firecrackers in frame.**

---

## 2. Dialogue-only: 4 details

Keep these out of the artwork. Let someone say them; do not add a feast table, fruit bowl, or horn just to prove them.

| # | Anchor | Dialogue job | Don't / uncertainty |
|---|---|---|---|
| 1 | **Media Noche** | Name the midnight meal as what everyone is waiting for; use it as a warm deadline or invitation. | Don't describe one universal menu. Households and regions differ, and not every community observes the same customs. **[Variation risk]** |
| 2 | **12 round fruits** | Play the count as a household running joke: 12 is the base, 13 is a "bonus month." | Counts vary — 13 in some homes, fewer in practice, pineapple tolerated as an extra. Never state "all Filipinos do exactly 12." **[Variation risk]** |
| 3 | **Torotot** | Make the party horn the safe, loud hero; pot lids and neighbors' noise belong to the same chorus. | Don't make firecrackers the only authentic sound, and don't mock kids who have none. Some communities use horns, whistles, drums, or music instead. **[Caution]** |
| 4 | **Tita / Lola** | Use as speakers and social titles: the food-pushing Tita, the deadpan Lola. They may be chosen family, not only blood relatives. | When a younger character addresses them, keep `po`/`opo` respectful unless that slip is the joke. Never make age, body, or illness the punchline; laugh *with* them. **[Grounded respect rule]** |

**Spare — tsinelas:** your list names five candidates for four dialogue-only slots. I kept **tsinelas** as the spare; use it only if swapping one out, and still do not add a fifth visual. Doorstep slippers are plausible texture but not a universal must. If used, keep them in speech ("Saan na naman ang tsinelas ko?") rather than in the art. **[Unsure / optional]**

---

## 3. Caption bank: 8 original lines

All **[Draft]**: original Taglish/Filipino, no copyrighted lyrics, no real creators or artists, no impersonation, no borrowed catchphrases. Counts include the speaker label and punctuation; every full line is under 80 characters. Longest is 67, so give the longer ones a roomy slot (about 3.5+ seconds) rather than squeezing them into a 1.2-second caption.

| # | Line | Chars | Use / watch-out |
|---|---|---|---|
| 1 | `Tita: Kain ka pa! Media Noche 'to, hindi lang pang-profile pic.` | 63 | Food-pusher warmth. "Pang-profile pic" is the only slang; read it aloud once. |
| 2 | `Lola: Twelve round fruits daw. Ay, labintatlo—bonus month.` | 58 | Count variation built in; Lola gets the last word. |
| 3 | `Tito: Torotot muna! Paputok, iwan na sa lumang taon.` | 52 | Safe-noise line without a lecture. |
| 4 | `Kapitbahay: Torotot pa lang 'yan. Hintayin mo ang pot lid.` | 58 | Street-chorus joke. Pot-lid banging is documented but not universal; treat it as this street's version. |
| 5 | `Tita: Pancit 'yan, ha. Huwag lang putulin, baka maputol ang swerte.` | 67 | Gentle food-superstition nagging. Longest line; needs the most room. |
| 6 | `Sari-sari: Load, yelo, torotot—listahan muna, bayad sa sweldo.` | 62 | Store credit plus New Year goods; works as `#gossip` or a caption. |
| 7 | `Lola: Upo ka muna. Media Noche muna bago ang rebolusyon.` | 56 | Deadpan warmth; pairs with any big or absurd sky beat. |
| 8 | `Kapitbahay: Ang galing! Pwede pong hinaan nang isang level?` | 59 | Polite volume joke; keep "po." Pairs with visual #7 so the videoke cue is present. |

---

## 4. Three small interactions (no new 3D models)

All three are text-only and reuse existing slots: `#gossip`, one `<li>` in `#results ul`, and the existing `#replay` handler. None adds geometry, a second control, or a gate to the show. All copy **[Draft]**.

### A. Right-side street click → sari-sari follow-ups

- **Existing hook [Code-read only]:** while state is `IDLE`, clicking `#scene` right of 62% of its width puts `Sari-sari: Utang muna. Divine power, cash only.` into `#gossip` (`src/main.ts`). The store is on the right in the current photo. No new 3D object.
- **Small addition:** keep that first-click line exact. On the 2nd and 3rd `IDLE` clicks, replace `#gossip` with:
  - 2nd click: `Sari-sari: Tingi muna, bayad mamaya. 'Yung sindi mo, nakalista na.` (66)
  - 3rd click: `Sari-sari: Yelo? Ubos na. Load? Meron. Chismis? Libre.` (54)
  - 4th click onward: alternate between the 2nd and 3rd lines. Reset the index when leaving `IDLE` or on Replay.
- **Why it fits:** small-quantity *tingi* buying, *suki* credit on a list, and the store as a social hub are already grounded in the research. No store interior, raycast, panel, or new button needed.
- **Guard:** only respond in `IDLE`, so a click cannot interrupt charging or the show.

### B. Results-screen joke

- **Where:** add one `<li>` as the last item of the existing report list in `index.html` (`#results ul`), before the achievement. No new section, asset, or 3D work.
- **Line (always):** `Sari-sari: Isang sindi, utang muna. Resibo: susunod na taon.` (60)
- **Optional cheap callback:** keep a single `sariSariClicked` boolean set by the right-side click. If true, swap the bullet to `Sari-sari: Suki na kita. Isang sindi, nakalista na.` (51). Persist it across Replays; it is a loyalty joke, not a badge or panel.
- **Caution:** keep it in the existing deadpan "Barangay Incident Report" voice. No official seals, real agencies, real officials, or real barangay paperwork.

### C. Replay callback

- **Trigger:** the existing `#replay` click at `RESULTS`, after `app.replay()` returns the app to `IDLE`. No new button or modal.
- **Behavior:** show one temporary line in the existing `#gossip`, for about 2.5–3 seconds:
  `Kapitbahay: Bumalik ka? Buti naman, may natirang pancit.` (56)
- **Rules:** if the player starts charging or clicks the sari-sari first, cancel the timer and let the normal sari-sari line take over. The line must not block input or reappear on the results screen. "Buti naman" is meant warm, not guilt-trippy. It calls back to Media Noche and the street's neighborliness without adding a character or model.

**One shared code gotcha [Code-read only]:** in current `src/main.ts`, `setState('IDLE')` sets `gossip.hidden = true` on every `publish()`, and `Application.frame()` calls `publish()` every frame. So the existing click line may be hidden on the very next frame. For A and C to stay visible, move the hide to the transition *out* of `IDLE` (or clear it explicitly when charging begins) and verify in a browser. Neither interaction should change the hold-to-charge flow, finale, results values, sharing, or download-card behavior.

---

**Out of scope / do not add:** copyrighted song lyrics or titles, real creator or artist names, imitation of a real person's voice or catchphrase, regional put-downs, poverty or body jokes, real barangay officials, real store brands, and URLs not already in the project documents.
