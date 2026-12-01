---
name: lge-any-any-fix-layout
description: Fixes layout bugs in any framework — positioning, overflow, scrolling, stacking and z-index, overlays, modals and drawers, sizing, responsive breakage. Finds the root cause in the live page, then always presents a plan with 2 options, simplest first. Use when the user reports an element that does not scroll, show, position, size or stack correctly.
metadata:
  framework: _any_frameworks
  subframework: _any_subframeworks
  activity: fix
  area: layout
---

# LGE: Fix > Layout

Simplest first: whatever is easiest to understand and has the fewest lines of code. Always give a plan with 2 options.

## Workflow

```
- [ ] 1. Reproduce and find the root cause
- [ ] 2. Map the scope
- [ ] 3. Present the plan with 2 options
- [ ] 4. Implement the chosen option
- [ ] 5. Verify
```

### 1. Reproduce and find the root cause

- Inspect the live element in the browser (browser or DevTools MCP) before reading code: computed styles of the element and its ancestors, overflow, position, transforms, pointer-events, and any listener calling `preventDefault()`.
- Name the owner of the behaviour: app code, the design system, a third-party package, or the browser.
- State the cause in one sentence before proposing anything.

### 2. Map the scope

- If the fix lands in a shared component, list every consumer it affects.
- For every API used, say where it comes from (the framework, the design system, a third-party package) and whether it is already a dependency.
- Never edit `node_modules` or vendored libraries; fix in app code.

### 3. Present the plan with 2 options

Always give exactly 2 options. Judge them only on how easy they are to understand and how few lines they need; no kind of change (CSS, props, markup, logic) is preferred by default. Recommend the option that wins on both.

Use this template:

```markdown
**Root cause:** <one sentence>

**Option A — <name> (recommended)**
- Change: <what and where>, ~<n> lines
- Why it's easy to follow: <one line>
- Scope: <components affected>
- Trade-off: <one line>

**Option B — <name>**
- Change: …, ~<n> lines
- Why it's easy to follow: …
- Scope: …
- Trade-off: …
```

Wait for the user to pick, unless they already asked to proceed when one option is clearly best.

### 4. Implement the chosen option

- Smallest diff that fixes the root cause; no speculative abstractions.
- Match the surrounding code style; comment only constraints the code cannot show.
- Check the docs for the installed framework version before using its APIs.
- Follow the project's own rules and skills (naming, CSS conventions, tests policy).

### 5. Verify

- Re-check the original reproduction in the live page.
- Run lint, type check, and the tests of the touched components.
- Report the result first, then what changed and its scope.

## Example (React)

Bug: a drawer's content scrolls with its scrollbar but not with the mouse wheel while a modal is open.

```markdown
**Root cause:** the modal's scroll lock (`react-remove-scroll`) cancels wheel events outside the modal; the drawer sits outside it.

**Option A — Make the drawer the active scroll lock (recommended)**
- Change: wrap the drawer in `<RemoveScroll enabled={open} noIsolation removeScrollBar={false} forwardProps>`, ~6 lines
- Why it's easy to follow: one wrapper using the library's own props, no new state
- Scope: every drawer built on the shared `Drawer`
- Trade-off: wheel no longer chains from the drawer to the page at its edges

**Option B — Render the drawer inside the modal's lock**
- Change: portal the drawer as a child of the modal, ~10 lines
- Why it's easy to follow: the drawer simply becomes part of the modal
- Scope: only drawers opened from the modal
- Trade-off: the modal's transform makes the fixed drawer position against the modal and may clip it
```
