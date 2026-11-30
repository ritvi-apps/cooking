# Screenshots, live web tests and name check (2026-11-30)

## Screenshots
`screens/<app>-1..4.jpg`: the first 4 iPhone screenshots from each US App Store listing (iTunes lookup API, `screenshotUrls`), for recime, deglaze, pestle, flavorish, honeydew, samsungfood, mela, recireel, pluck, wecipe.

What they show, read from the images:

| Feature | ReciMe | Deglaze | Pestle | Flavorish | Honeydew | Samsung | Mela | ReciReel | Pluck | Wecipe |
|---|---|---|---|---|---|---|---|---|---|---|
| Social video import claimed | Y | Y | Y | Y | Y | – | – | Y | Y | Y |
| Share-sheet import | – | Y | – | – | – | – | – | Y | Y | Y |
| Paste-link field | – | – | – | – | Y | – | – | – | Y | – |
| Photo / screenshot import | Y | – | – | Y | Y | – | – | – | Y | – |
| Collections | Y | Y | Y | Y | Y | – | – | – | Y | Y |
| Source badge on recipe | – | Y | – | Y | – | – | Y | Y | – | Y |
| Cook mode | – | – | Y | – | – | – | Y | Y | – | Y |
| Servings control | – | – | Y | Y | Y | – | Y | – | – | Y |
| Unit convert | – | – | Y | Y | – | – | – | – | – | – |
| Nutrition | – | – | – | Y | Y | Y | – | Y | – | Y |
| Meal plan | – | Y | Y | Y | Y | Y | Y | – | Y | – |
| Grocery list | – | – | – | Y | Y | – | Y | – | – | Y |
| AI chat / swaps | – | Y | – | – | Y | – | – | – | Y | – |
| Share recipe | – | – | – | Y | Y | – | – | Y | – | – |
| Free-quota badge | Y | – | – | – | – | – | – | Y | – | Y |
| Play source video | – | – | – | – | Y | – | – | – | – | – |
| Background extract + notify | – | – | – | – | – | – | – | – | Y | – |

Headlines: ReciMe "World's most popular recipe organizer" · Deglaze "All Your Recipes, One App." · Pestle "Save recipes from anywhere in seconds" · Flavorish "Save recipes from anywhere" · Honeydew "Organize social media video recipes with one tap." · ReciReel "Cooking videos, turned into recipes." · Pluck "Share a reel. Get a recipe." · Wecipe "Never lose recipes".

Layout notes: servings is a "− 2 +" stepper under the Ingredients header (Flavorish, Wecipe) or a "Scale" link beside it (Pestle, Honeydew). Import starts from the iOS share sheet in Deglaze, ReciReel, Pluck, Wecipe. Pluck extracts in the background and notifies, with "Go Back to Instagram".

Not shown by any: voice control, household sharing, side-vs-main scaling, on-screen text detection (claimed only in store text).

## Live web tests (Obscura browser, no sign-in)
None of 7 web tools imported a video without an account, so import quality was not measured.

| Tool | Where it stopped |
|---|---|
| cooked.wiki | paste box → /login |
| ReciMe web | log-in screen |
| Samsung Food web | Cloudflare check never cleared |
| Deglaze web (web.deglaze.app) | /sign-in |
| Taskade video/audio to recipe | /signup |
| ScreenApp video-to-recipe | read the video title, then sign-in modal |
| Video2Recipe.com | hCaptcha; plain post said "This video doesn't seem to be related to cooking"; FAQ: music-only videos "can't be converted" |

Screens: `tests/<tool>-1.png`.
Vendor claim, not checked: Deglaze's own test (deglaze.app/compare/recipe-app-video-import-test, 2026-11-17) says Deglaze 10/10, ReciMe 7/10, Samsung Food 0/3.
TikTok redirects to tiktok.com/in/about from India. Instagram reel pages show full captions without sign-in.

Test links kept for a signed-in test later:
1. YouTube, music only, on-screen text: https://www.youtube.com/watch?v=Tu2FmfzGLaU (paneer butter masala; recipe card 26 ingredient lines, 5 servings)
2. YouTube Short: https://www.youtube.com/shorts/r749pRHjkXQ (kande pohe; description 15 ingredients, 2 with amounts)
3. Instagram reel, Hinglish: https://www.instagram.com/reel/C-PN6mRSkvm/ (caption 9 ingredients with amounts)
4. Instagram reel, music only: https://www.instagram.com/reel/Df4BQpwDgEN/ (jowar soup; no list in caption)
5. TikTok: https://www.tiktok.com/@andy_cooks/video/7392916130341408001 (corn ribs; 6 ingredients)

## Name check
"My Cookbook": taken. App Store: 5 exact or near titles (largest 43 ratings, id1015322975); Google Play "My Cookbook" by Aduílio Silva, 100K+ installs (com.aduilio.recipes). 5 of 9 top US results for "my cookbook" carry the name. mycookbook.com and mycookbook.app are live sites. USPTO MYCOOKBOOK sn 97867903 abandoned 2025-04-28.
"Recipe Book": taken. App Store "Recipe Book" id1550838052 (11 ratings, 2026-11) and id1239451209; Google Play "Recipe book : Healthy recipes" 100K+. recipebook.com registered since 1996; recipebook.app resolves to a parked page. No live class 9/42 mark found (search incomplete). Live related mark: THE RECIPE BOX, sn 86733482, class 9 recipe app.
No exact App Store title (top 50, us/in/gb), Play / trademark / domain not checked: Stove Notes, Recipe Margin, Recipe Ledger. Risky: Home Recipe Box (near THE RECIPE BOX), Family Recipe Tin (3 "Recipe Tin" apps).
Sources: itunes.apple.com/search; play.google.com search; tsdr.uspto.gov/statusview/sn97867903; whois and curl.
