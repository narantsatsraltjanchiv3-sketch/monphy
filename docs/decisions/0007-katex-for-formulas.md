# 0007. KaTeX for formulas

- **Status:** Accepted
- **Date:** 2026-11-30

## Decision
Formulas are stored as **LaTeX** and drawn with **KaTeX**.

## Options considered
| Option | Why not chosen |
|---|---|
| MathJax | Slower, larger; KaTeX is faster on phones |
| Images of formulas | Cannot be copied, searched, zoomed sharply or translated |

## Consequences
- ✅ Fast, sharp, works offline, and the student can copy the LaTeX.
- ✅ The same renderer shows maths in AI Teacher answers.
- ✅ Automated tests render **every formula in both languages** to catch broken LaTeX.
- ❌ KaTeX supports slightly fewer LaTeX commands than MathJax; none of our formulas need the missing ones.
