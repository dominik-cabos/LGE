# Leitlinien für Generative Exzellenz (LGE)

*Guidelines for Generative Excellence.*

A set of skills and rules for particular types of jobs, related to developer craft: a craftsmanship developer set of skills and rules for React > Next and other frameworks / libraries.

## Taxonomy

Every guideline lives exactly four levels below this folder:

```
<framework>/<subframework>/<activity>/<area>/SKILL.md
```

| Level | Examples | Wildcard (applies to all) |
| --- | --- | --- |
| framework | `react`, `angular`, `vue` | `_any_frameworks` |
| subframework | `next`, `react-router` | `_any_subframeworks` |
| activity | `fix`, `build`, `test`, `refactor` | `_any_activity` |
| area | `layout`, `ui`, `routing`, `state` | `_any_area` |

- If the framework is `_any_frameworks`, the subframework must be `_any_subframeworks`.
- Allowed values are listed in [TAXONOMY.md](TAXONOMY.md). Add a new value there before using it.

## Naming

A skill is named `lge-<framework>-<subframework>-<activity>-<area>`. Each wildcard is written as `any`, and trailing `any` segments are dropped. At least one segment always remains after `lge`.

| Path | Name |
| --- | --- |
| `react/next/fix/ui` | `lge-react-next-fix-ui` |
| `react/_any_subframeworks/fix/ui` | `lge-react-any-fix-ui` |
| `react/_any_subframeworks/_any_activity/_any_area` | `lge-react-any` |
| `_any_frameworks/_any_subframeworks/_any_activity/_any_area` | `lge-any` |

Each `SKILL.md` repeats its four levels under `metadata` in the frontmatter.

## Guidelines

| Name | Path | Purpose |
| --- | --- | --- |
| `lge-any` | `_any_frameworks/_any_subframeworks/_any_activity/_any_area` | General coding rules for any task |
| `lge-any-any-fix-layout` | `_any_frameworks/_any_subframeworks/fix/layout` | Fix layout bugs in any framework |

## Adding or changing a guideline

Ask the agent to add or change a guideline. The `lge-intake` skill (`_intake/SKILL.md`) asks the four levels first, writes the file, runs the validator, and packages a zip once you confirm.

By hand:

```bash
node scripts/validate.mjs   # check paths, names and metadata
sh scripts/package.sh       # validate, then zip to ~/Downloads
```

## Installing a zip

1. Unzip into `~/.cursor/skills/`, replacing any existing `leitlinien-generative-exzellenz` folder.
2. Open a new Cursor chat so the skills are picked up.
