# APPNAME

The repository is named `cooking` until the name is chosen and cleared.

Before starting work, read `.context/tasks.md`. It is the ordered queue: the top
item of `## Now` is the next action. After finishing, delete the task.

## Repository rules

1. No application code yet. The design set is the spec.
2. Keep product material in the `.context/` folder that owns it. HTML is the
   spec for anything visual; the wiki holds what a picture cannot.
3. `.context/raw/` is immutable. The pre-commit hook in `.githooks/` refuses a
   change, rename or delete there (`git config core.hooksPath .githooks`).
4. Never invent a recipe, an ingredient or an amount in a design. Use recipes
   that a real test extracted (`.context/raw/2026-11-30-video-recipe-market/accuracy/`).
5. The app never downloads a video. Input is the post's text and the cook's own
   screen recording ([[import-sources]]).

## Designs

`.context/designs/` is a Babul design set: `.claude/rules/design-sets.md` says
how it is built. `node scripts/check-designs.mjs` checks the reserved `src.*`
colours and that every recipe is one from the accuracy test; read the diff
against the rest of that rule.

Reserved colours: `src.*` is where an ingredient came from (caption, said, on
screen, seen only) and nothing else ([[source-tags]]). Brand tomato is the
primary action.

## Before calling work done

1. Run `node scripts/check-designs.mjs`.
2. Read the diff against `.claude/rules/design-sets.md` and `.claude/rules/wiki.md`.
3. Reflect changed behaviour in `CLAUDE.md` and any affected `.context/` page.
