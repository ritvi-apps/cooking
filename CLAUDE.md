@AGENTS.md

# hamburg — Claude Code context

hamburg is a kitchen companion: deep guides to ingredients, what each one
becomes, and what pairs with it. 100% vegetarian. See `README.md`.

**Status:** design only. There is no application and nothing is deployed. The
static design set in `.context/designs/` is the product's only source of
truth. No script renders a screen.

## Vocabulary

- **Ingredient**: a thing you cook with. It has a category.
- **Dossier**: everything about one ingredient on one page.
- **Journey**: a graph of what a raw ingredient can become. Legacy; being
  folded into dossiers.
- **Step page**: one transformation, as big numbered steps.
- **Pairing**: two things that go together or fight, with the reason.
- **Skill state**: solid, learning or todo.

## Wiki

`.context/wiki/` is the knowledge base. Read `.claude/rules/wiki.md` before
touching a page.
