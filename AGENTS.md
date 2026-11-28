# hamburg

The repository is named `cooking`; the product calls itself hamburg.

Before starting work, read `.context/tasks.md`. It is the ordered queue: the top
item of `## Now` is the next action. After finishing, delete the task.

`.context/` has ten folders, one job each (see `~/git/ritvi-apps/CLAUDE.md`).
`.context/README.md` says which are present here and why the rest are not.

## Repository rules

1. This repository holds no application code. Do not add any.
2. Keep product material in whichever of the ten `.context/` folders owns it.
   HTML is the spec for anything visual; the wiki is for what a picture cannot
   hold. The page inventory is the pages themselves, never a list in Markdown.
3. Do not create top-level `docs/`, `wireframes/` or `prototype/` directories.
4. `.context/raw/` is immutable.
5. Everything is vegetarian, and a recipe is added only after it was cooked.
   See `.context/wiki/concepts/growth-rule.md`.

## Designs

`.context/designs/` is a Babul design set: `.claude/rules/design-sets.md` says
how it is built. The shell reads pages, links, journeys and components from the
HTML itself; there is no data file to update. What designs cannot show (a page's
notes, design decisions, colour rules) is in `wiki/` (`surfaces/`, `decisions/`,
`concepts/`).

Reserved colours: sage is the primary action and "solid", butter is
"learning", coral is "avoid", and `cat-*` is an ingredient's category and
nothing else (`tokens.js` says so on each).

## Before calling work done

1. Read the diff against `.claude/rules/design-sets.md` and
   `.claude/rules/wiki.md`; nothing checks them for you.
2. Reflect changed behaviour in `CLAUDE.md` and any affected `.context/` artifact.
