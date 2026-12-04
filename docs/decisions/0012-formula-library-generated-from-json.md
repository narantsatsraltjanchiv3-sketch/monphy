# 0012. The formula library is generated from JSON files

- **Status:** Accepted
- **Date:** 2026-12-01

## Context
The project owner prepared two formula files: a **Mongolian master** (`fizikiin_tomyoonii_san_mn.json`,
93 formulas, 12 categories, 12 constants) and an **English version** (`physics_formulas_database.json`).
The files were numbered differently and did not match one-to-one. Many standard school formulas were
missing.

## Decision
A Python script (`frontend/scripts/build_formulas.py`, run with `npm run formulas`) **generates** the
app's formula library:
- matches the Mongolian and English formulas **by meaning** (a hand-checked table, not by number),
- converts units and subscripts for the English view,
- adds hand-written usage notes and worked examples (`extras.json`),
- adds **169 standard formulas** that were missing (`additions.json`), including a new **Vectors** topic,
- **stops with a clear error** if any translation or unit is missing.

The generated file must never be edited by hand.

## Result
**265 formulas in 13 topics**, all bilingual, every one rendered and checked in automated tests.

## Consequences
- ✅ One source of truth; the owner can edit the JSON and rebuild.
- ✅ Problems in the source files were found and listed for review (`docs/formula-review.md`).
- ❌ The additions and some Mongolian terms still need a physics teacher's review.
