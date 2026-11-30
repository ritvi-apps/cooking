# Accuracy test: Gemini, video and caption → recipe (run 2026-11-30)

Models: `gemini-3.5-flash-lite` and `gemini-3.8-flash` (Gemini API, AskCal project key, temperature 0, JSON output).
Modes: **video** = the public YouTube URL passed to Gemini (official `file_data`, videos 1–2 only); **text** = the caption or description only (all 5).
Instagram and TikTok video were not tested: no official way to pass them (see `../cost-legal.md`). Raw outputs: `runs/*.json`. Answer key: `ground-truth.md`.

Prompt asked for: is_recipe, servings, ingredients with amount, unit and a source tag (spoken / on_screen / caption / seen_only / guessed), steps; "do not invent an amount".

## Results

| # | Video | Mode | flash-lite | 3.8 flash | Answer key |
|---|---|---|---|---|---|
| 1 | Paneer butter masala, music + on-screen text, 3:01 | video | 22 items, all tagged on_screen, 10 steps, 8 s | same 22 items, 13 steps, 17 s | card: 26 items |
| 1 | same | text (description has only a link) | "not a recipe" ✓ | "not a recipe" ✓ | no list in text |
| 2 | Kande pohe, Short, 33 s | video | 12 of 15 names, 0 amounts, 3 s | 13 of 15 names, 1 of 4 amounts, +1 extra (water), 15 s | 15 items, 4 with amounts |
| 2 | same | text | 15 of 15 ✓ | 15 of 15 ✓ (flagged "no steps") | 15 |
| 3 | Wafer rolls, Instagram | text | 9 of 9, all amounts ✓ | 9 of 9, all amounts ✓ | 9 |
| 4 | Jowar soup, music only, link to a different soup | text | "not a recipe" ✓ | "not a recipe" ✓ | no written recipe |
| 5 | Corn ribs, TikTok | text | 6 of 6, all amounts ✓ | 6 of 6, all amounts ✓ | 6 |

## What it shows
- **Caption text with a list: perfect.** 30 of 30 ingredients and every amount, both models. This is the easy case and every competitor does it.
- **No list in the text: both models refused to invent one** (videos 1 and 4) and did not follow the link, so the jowar-soup trap did not catch them.
- **Video 1 (on-screen text, no speech): the two models gave the same 22 items and amounts, all read from the screen.** They differ from the website card on 4 items (1 onion vs 2, 2 tomatoes vs 3, 10 cashews vs 3 tbsp, 3 garlic vs 5) and miss cumin, cinnamon, cloves and coriander powder. Both models agreeing exactly suggests the video and the card differ, but nobody watched the video to check. **Unverified.**
- **Video 2 (short, spoken, fast): names are good, amounts are not.** 3.8 flash got 13 of 15 names (missed turmeric, cumin seeds) and 1 of 4 amounts; flash-lite 12 of 15 and none. Amounts the creator only says once in a fast short are lost.
- **Hidden ingredients:** 3.8 flash tagged green chillies, mustard seeds and curry leaves as "seen only" in video 2. All three are real (they are in the description). So the source tag works on this one case; not enough to call it reliable.
- **Servings:** never given by the video or caption, and both models correctly left it empty. Scaling needs the user to set the base servings.
- **Cost:** a 3-minute video used 16,285 input tokens, a 33-second short 3,176. Prices for these two model versions were not read; at the Gemini 2.5 Flash-Lite list price ($0.10 per 1M input) that is under $0.002 per video.

## Not tested
- Instagram and TikTok video (music-only reel 4 is the hard case). No sanctioned access.
- Competitors on the same links: Deglaze and ReciMe need sign-in.
- Five videos is a small sample. It shows the kind of errors, not an error rate.

## Screen recording test: video 4, jowar soup (run 2026-11-30, same day)
Method: the reel played in Chrome (signed out) and was recorded from the page's own player (`captureStream`, 89 s, 26 MB webm), as a user's screen recording would be. Sent to Gemini through the File API, then deleted there. The recording is not kept in the repo. Outputs: `runs/v4-recording-*.json`.

| Model | Result | Time |
|---|---|---|
| gemini-3.5-flash-lite | recipe; 14 ingredients, 13 with amounts, all tagged on_screen; 10 steps | 10 s |
| gemini-3.8-flash | the same 14 ingredients and amounts; 8 steps | 18 s |

Ingredients both gave: 3 tbsp jowar flour, 1 cup water, 2 tsp oil, 1 inch ginger, 3 cloves garlic, 2 green chilli, ½ onion, ½ capsicum, ½ carrot, 3 tbsp sweet corn, 4 cup water, 1 tsp salt, 2 tbsp coriander, ½ lemon juice.

Checked by eye on 3 frames: "WATER - 1 cup" on screen at 0:16 (matches); onion and green chilli in the pan at 0:40 (match); "JOWAR MIXTURE" at 1:02. Not every frame checked.

What it shows: a music-only reel whose caption links to a different recipe becomes a full recipe from a screen recording, and two models agree on every item. The caption alone gave nothing (both models said "not a recipe"). This is the case screen recordings are for.
