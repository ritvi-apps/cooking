---
type: synthesis
last-verified: 2026-11-30
ideas: [IDEA-0004]
---

## Summary
A sample feature map for the video-to-recipe app (working name only; "My Cookbook" and "Recipe Book" are both taken). Every row says how many of the 10 top apps show it, so the map separates what users expect from what nobody offers yet. Market facts: [video-recipe-market](video-recipe-market.md).

## 1. Table stakes: without these the app loses on day one
| Feature | Apps showing it (of 10) |
|---|---|
| Import from TikTok, Instagram, YouTube, Facebook | 8 (store text: all 10 except Samsung, Mela) |
| Start import from the share sheet, no copy-paste | 4 (Deglaze, ReciReel, Pluck, Wecipe) |
| Clean recipe page: ingredients, steps, source badge | 8 |
| Collections | 7 |
| Servings stepper "− 2 +" under the ingredients | 5 |
| Grocery list | 4 |
| Share a recipe | 3 |

## 2. Common, can wait for later
Meal plan (7, two only as a tab) · nutrition (5) · photo or screenshot import (4) · cook mode (4) · AI chat or swaps (3) · unit convert (2) · buy online (2).

## 3. Not offered by any of the 10: the only room to be different
| Feature | Evidence it is missing | Ties to |
|---|---|---|
| Scale a dish as a side or a main | no app claims it; Flavorish only cooks main and sides at once | the owner's idea |
| Show where each ingredient came from (said, on screen, caption, guessed) and flag guesses for approval | on-screen detection is claimed by 3 apps, none shows the source per ingredient; Apify actor does it, not a consumer app | "wrong imports" complaint; "approved recipes" in the idea |
| Voice note or audio clip as input | none of the 10; claimed by Marinate, Ambre, AI Cookbook (not opened) | the owner's idea |
| Music-only videos with the recipe only on screen | Video2Recipe FAQ: "can't be converted"; Deglaze claims it | the test links in raw |
| Hindi / Hinglish creators | ReciMe review: "struggle with some accents and… slang" | the 2026-11-04 revisit test |

## 4. Paywall shape seen
Free quota with a badge ("3 left", "0 of 3", "2/35 ce mois"); paid $2.99, $9.99 a month or $24.99, $99.99 a year. The top complaint is this paywall.

## 5. Left out on purpose
Discover feed, buy-online links, calendar sync, ChatGPT connector, household accounts: each is in 1–2 apps and has no tie to a complaint.

## Not proven
- Import quality: no web tool imported without an account, so nothing was measured. The signed-in test with the 5 links in `raw/2026-11-30-video-recipe-market/screens-and-tests.md` is still to do.
- Whether section 3 is enough to make people switch: no data.

## Sources
- `raw/2026-11-30-video-recipe-market/screens/` (40 store screenshots) and `screens-and-tests.md`
- `raw/2026-11-30-video-recipe-market/competitors.md`
