# APPNAME

Share a recipe post from TikTok, Instagram, YouTube or Facebook, or a screen
recording of one. Get a clean recipe that shows where each ingredient came from.
Check it, then scale it for any number of people, as a main or a side.

**Status:** design only. No app is built and nothing is deployed. The design set
in `.context/designs/` is the spec.

## How a recipe gets in

1. The caption or description is read first. When it lists the recipe, it is exact.
2. A public YouTube video is read by the AI model directly.
3. When the recipe is only on screen, the cook shares a screen recording.

The app never downloads a video and never gives one to the user (App Store
guideline 5.2.3, and the YouTube, TikTok and Meta terms).

## Viewing the designs

Open `.context/designs/mobile/index.html` from disk. Pure HTML, no build step.

## Where things are

Start at [`.context/README.md`](.context/README.md).
