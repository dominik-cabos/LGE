---
name: lge-intake
description: Adds, changes or fixes guidelines in the LGE library (Leitlinien für Generative Exzellenz). Asks framework, subframework, activity and area before writing a guideline, validates the library, and packages a zip once the user confirms. Use when the user asks to add, save, create, change or fix a guideline, rule or skill in LGE.
---

# LGE intake

The library root is the folder above `_intake/` (normally `~/.cursor/skills/leitlinien-generative-exzellenz`). Read its `README.md` for the naming rules and `TAXONOMY.md` for the allowed values.

## Adding a guideline

1. **Ask the four levels first**, using AskQuestion, one question per level, offering the `TAXONOMY.md` values plus the wildcard:
   - framework (`_any_frameworks` for all)
   - subframework, asked only when a framework was chosen; otherwise it is `_any_subframeworks`
   - activity (`_any_activity` for all)
   - area (`_any_area` for all)

   If the user needs a value that isn't listed, add it to `TAXONOMY.md` first.
2. **Work out the path and name.**
   - Path: `<framework>/<subframework>/<activity>/<area>/SKILL.md`
   - Name: `lge-` plus the four levels joined by `-`, each wildcard written as `any`, trailing `any`s dropped, at least one segment kept. For example `react/_any_subframeworks/fix/ui` gives `lge-react-any-fix-ui`.
   - If a guideline already exists at that path, change it instead of creating a second one.
3. **Write `SKILL.md`** with this frontmatter:

   ```yaml
   ---
   name: <name>
   description: <what it does and when to use it, third person>
   metadata:
     framework: <framework folder>
     subframework: <subframework folder>
     activity: <activity folder>
     area: <area folder>
   ---
   ```

   Keep the body short, and follow the general rules in `lge-any`.
4. **Add a row** to the Guidelines table in `README.md`.

## For every change (added, edited or fixed)

1. Run `node scripts/validate.mjs` from the library root and fix anything it reports.
2. Summarise the change and ask the user to confirm it is OK.
3. Once they confirm, run `sh scripts/package.sh` and give them the zip path it prints.
