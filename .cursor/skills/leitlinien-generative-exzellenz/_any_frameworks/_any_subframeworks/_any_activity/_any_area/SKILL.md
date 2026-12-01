---
name: lge-any
description: General LGE coding rules for any framework and any task — simplest first (easiest to understand, fewest lines of code), a plan with 2 options, root cause before fix, stated scope. Use for any coding task: fixing, building, refactoring, reviewing or testing code.
metadata:
  framework: _any_frameworks
  subframework: _any_subframeworks
  activity: _any_activity
  area: _any_area
---

# LGE: General rules

Simplest first: whatever is easiest to understand and has the fewest lines of code.

- **Root cause before code.** State the cause, or the goal, in one sentence before proposing a change.
- **Plan with 2 options.** When there is a real choice, give 2 options, each with a rough line count and why it is easy to follow, and recommend one. Wait for the user to pick unless they asked to proceed.
- **Scope.** For a change to shared code, list everything it affects.
- **Origin.** Say where each API comes from (the language, the framework, a design system, a third-party package) and whether it is already a dependency.
- **No library edits.** Never edit `node_modules` or vendored code; change app code.
- **Project first.** Follow the project's own rules, skills and conventions where they are more specific.
- **Verify.** Run the relevant checks and tests, and report the result before the details.
