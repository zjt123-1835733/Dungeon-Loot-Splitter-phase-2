# Dungeon Loot Splitter - Phase 2 (State-Driven)

A reactive refactor of Phase 1. The loot array and party size are the single
source of truth; the interface is always rebuilt from that state by one function,
`updateUI()`. No button press is needed to keep totals current.

## Required file structure

```
/index.html
/css/style.css
/js/script.js
/images/validation.png    (add your W3 validator screenshot)
```

No inline CSS, no inline JavaScript, no inline event handlers.

## What changed from Phase 1

- Each loot object now stores `quantity`; total loot is value x quantity summed.
- A single `updateUI()` does all calculation and rendering. Handlers only change
  state, then call `updateUI()`.
- Each row has a Remove button; removal uses `splice()` then `updateUI()`.
- Party size changes update the UI live (`input` event).
- Split Loot button is disabled (via the `disabled` attribute) when the array is
  empty or the party size is invalid.
- Empty state shows a "No loot added." message; totals and split results are
  hidden using a `.hidden` CSS class (not inline styles).
- Loot list is a CSS grid table (Name / Value / Quantity / Remove).

## Requirement mapping

- State / source of truth: `loot` declared at top of `script.js`; plain object
  literals `{ name, value, quantity }`; no `class` used.
- Loops: a traditional `for` loop calculates the total; a second `for` loop
  renders the rows. Both live inside `updateUI()`.
- Validation before mutation: `addLoot()` rejects empty names, non-numeric or
  negative values, and quantities below 1, so invalid data never enters the array.
- Action gating + visibility: handled in `updateUI()` with `disabled` and the
  `.hidden` class.
- DOM access: `getElementById()` only; no `querySelector`/inline `onclick`.
- Functions: `addLoot()`, `updateUI()`, `removeLoot()` (plus `splitLoot()`, which
  only calls `updateUI()`).
- Currency: `toFixed(2)` for Total Loot and Loot Per Party Member.
- Responsive: mobile-first; two-column grid at 768px; reflection spans both.

## Deploy (gh-pages)

Push with `index.html` at the repo root, then enable GitHub Pages from the
`gh-pages` branch (or main, depending on your setup). Confirm no console errors.

## Submission checklist

- [ ] GitHub repository URL
- [ ] GitHub Pages (gh-pages) deployment URL, no errors/warnings
- [ ] Logic flow sketch (User action -> State change -> updateUI() -> UI update)
- [ ] `images/validation.png` W3 screenshot
- [ ] Metatags, ADA (labels, contrast, focus), well-commented code
