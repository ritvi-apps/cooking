---
type: synthesis
last-verified: 2026-11-30
ideas: [IDEA-0004]
---

## Summary
The market is full: at least 35 apps turn a social video link into a recipe, and 25 of them launched in 2025–2026. On-screen ("hidden") ingredient detection is already claimed by Deglaze, Pluck and ReciReel. No app found scales a dish as a side versus a main; that is a feature, not a product.

## Competitors

| Product | Platform | Price | Rating (count) | Last update | Earnings (source, type) |
|---|---|---|---|---|---|
| [ReciMe](https://apps.apple.com/us/app/id1593779280) | iOS · Android · web | free (limited imports), $6.99, $59.99 | 4.8 (346K) | 2026-11 | $50K, $2.78M a month; estimates disagree ~40x. AppMagic via 36kr (2026-11-12): ~$2.78M in 30 days. Funding $2M total |
| [Samsung Food](https://apps.apple.com/us/app/id1133637674) | iOS · Android | $6.99/mo, $59.99/yr | 4.8 (6.5K) | 2026-07 | unknown; bought by Samsung 2019, price not disclosed |
| [Deglaze](https://apps.apple.com/us/app/id6443578246) | iOS · Android | 5 saves/week free, $49.99/yr | 4.9 (4.2K) | 2026-11 | "$25k", modeled (Screensdesign, undated) |
| [Honeydew](https://apps.apple.com/us/app/id6714449541) | iOS · Android | $6.99/mo, $39.99/yr | 4.8 (2.1K) | 2026-11 | unknown; 100K+ Play installs |
| [Pestle](https://apps.apple.com/us/app/id1574776971) | iOS | $2.99/mo, $24.99/yr, lifetime | 4.7 (1.9K) | 2026-11 | unknown |
| [Flavorish](https://apps.apple.com/us/app/id6478546136) | iOS · Android | $4.99/mo, $49.99/yr | 4.7 (1.7K) | 2026-11 | unknown; 50K+ Play installs |
| [ReciReel](https://apps.apple.com/us/app/id6763971435) (new) | iOS | 3 free imports, $9.99/mo | 4.9 (14) | 2026-11 | unknown |
| [Clip Recipe](https://trustmrr.com/startup/clip-recipe) (indie) | web/app | subscription | - | 2026-11 | $268 MRR, $11,551 all-time, verified (TrustMRR) |
| ReelMeal · Recip · Origano (indies) | various | subscription | - | 2026 | $0 · $7 · ~$27 MRR (TrustMRR) |

Full list of 35: `raw/2026-11-30-video-recipe-market/competitors.md`.

## Features

| Feature | ReciMe | Deglaze | Honeydew | Pestle | Flavorish | ReciReel | Pluck |
|---|---|---|---|---|---|---|---|
| TikTok / IG / YouTube import | yes | yes | yes | yes | yes | yes | yes |
| Facebook import | yes | yes | yes | yes | yes | yes | no |
| Reads video audio | yes | yes | ? | ? | yes | yes | yes |
| Separate audio clip / voice note | no | no | no | no | no | no | no |
| On-screen ingredients | ? | yes | no | no | no | yes | yes |
| Serving scaling | yes | yes (Pro) | yes | yes | yes | no | no |
| Side vs main scaling | no | no | no | no | no | no | no |
| Save, collections, share | yes | yes | yes | yes | yes | partly | yes |

Separate voice-note import is claimed by Marinate, Ambre and AI Cookbook (not opened).

## What users say
**Top complaints** (2026-11-04 count, ReciMe 200 + Flavorish 126 reviews; quotes refreshed 2026-11-30)
- Paywall, import limit, surprise charges: 1★ is 33% and 41% of reviews read.
- Wrong imports: wrong quantities, steps in the ingredient list, accents and slang missed.
- Crashes and lag, mostly iPad.

**Top praise**
- No more lost screenshots and saved TikToks.
- Works from video with no caption.
- Grocery list and meal plan from saved recipes.

Quotes: `raw/2026-11-04-video-recipe-market/reviews.md`, `raw/2026-11-30-video-recipe-market/competitors.md`.

## Earnings in this category
- One leader earns a lot (ReciMe, modeled $1M+ a month since 2025). The rest of the visible tail earns little: verified indie video-import apps make $0, $268 a month.
- RevenueCat 2026 (all subscription apps, 2025 data): median app earns ~$72 a month after one year; 17.3% reach $1K a month and 4.6% reach $10K a month within two years.
- Resale: recipe apps are listed at 1.3x revenue to ~3.4x profit (Acquire, Flippa asking prices). A $268 MRR app at 3x yearly revenue is about $10K.

## Cost and difficulty
- AI cost per 60-second reel: $0.0003 (caption text) to $0.005 (video frames + Haiku 5.5). Gemini reads a public YouTube URL directly, free in preview. Not the problem.
- Fixed: Apple $99/year, Google Play $25 once (card needed), RevenueCat free to $2.5K a month.
- Hard part is access. No official API gives another creator's TikTok, Instagram or Facebook video or caption to a commercial app. Downloading breaks YouTube, TikTok and Meta terms, and App Store rule 5.2.3 forbids saving media from third-party sources without authorization. Many such apps are live anyway; no rejection of one was found.
- Legal: US Circular 33 says an ingredient list and simple directions are not copyrightable; the creator's wording, photos and video are.
- Accuracy: no published benchmark exists. Reviews report about 80% clean imports at best.

## Market fit
- Who pays: home cooks who save recipes from social media; reviews read as mostly US parents planning family meals.
- How many: ReciMe claims 15 million users (release notes, 2026-11); AppGoblin models 13.4M installs, 1.1M monthly users. Market-size reports disagree 4x and are not credible.
- What they use today: screenshots, saved posts, and the apps above.

## Sources
- `raw/2026-11-30-video-recipe-market/` (competitors.md, earnings.md, cost-legal.md): every link and its date.
- `raw/2026-11-04-video-recipe-market/` (first review, review counts, screenshots).
