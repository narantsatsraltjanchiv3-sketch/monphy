# Formula library: how it's built and what to review

The formulas in the app come from **your two JSON files** in `docs/formulas/`:

| File | Role |
|---|---|
| `fizikiin_tomyoonii_san_mn.json` | **Master**: 12 categories, 93 formulas, LaTeX, Mongolian names and variables, 12 constants |
| `physics_formulas_database.json` | English names and variable meanings, matched to the Mongolian formulas **by meaning** (the two files are numbered differently) |
| `extras.json` | Hand-written "when to use", worked examples and grades for 23 formulas (kept from the earlier version where the formula is identical) |
| `additions.json` | **169 standard formulas missing from the two files** (incl. the new Vectors topic) (grades 6–12 and first-year university), bilingual. Readable source: `frontend/scripts/make_additions.py` |

The app reads the generated file `frontend/src/content/formulas/library.ts`. **Don't edit that file.** To change
a formula, edit the JSON and run:

```sh
cd frontend
npm run formulas   # rebuilds library.ts; stops with a clear message if a translation or unit is missing
npm test           # checks every formula renders in KaTeX in both languages
```

Result: **265 formulas in 13 topics** = 93 from the Mongolian file + 3 that only exist in the English file
(entropy change, sound level in decibels, Malus's law) + 169 standard additions (16 of them in the new
**Vectors** topic, defined in `NEW_TOPICS` in `build_formulas.py`).

## The 169 additions (please have a physics teacher check)
Scope: everything a student meets from grade 6 to 12, plus first-year university general physics.
Vectors 16 · Kinematics 10 · Dynamics 15 · Statics & rotation 13 · Work & energy 8 · Fluids 9 · Thermodynamics 19 ·
Waves 10 · Electricity & magnetism 30 · Optics 12 · Relativity 6 · Quantum & nuclear 13 · Astrophysics 8.

- [ ] **Gas law names differ between traditions.** Mongolian/Russian books: isobaric V/T = const is
      *Гей-Люссакийн хууль*, isochoric p/T = const is *Шарлийн хууль*. English books call them the reverse
      (*Charles's law* = isobaric, *Gay-Lussac's law* = isochoric). The app uses each language's own tradition.
- [ ] **Lensmaker's equation** uses the "+ for convex surfaces" sign rule common in Mongolian textbooks.
- [ ] **Power is `N`** in the additions too (rotational power `N = Mω`), matching your file.
- [ ] **University level** (no grade given): Biot–Savart, Gauss, Stokes, Compton, particle in a box, physical
      pendulum, relativistic Doppler, Tsiolkovsky, critical density.
- [ ] Mongolian terms to confirm: "кризисийн нягт", "оддын хэмжигдэхүүн", "цохилт" (beats), "хөргөлтийн коэффициент".

## What the build does automatically
- English names/meanings come from the English file when the formula matches; the 17 formulas and
  94 variable meanings missing there were translated by hand (in `frontend/scripts/build_formulas.py`).
- Mongolian subscripts are shown in English in the English view: `F_{үр}` → `F_f`, `A_{гар}` → `A_out`,
  `ρ_{ш}` → `ρ_f`, `E_{хол}` → `E_b`, etc. The Mongolian view keeps your LaTeX exactly.
- Units are converted both ways (м/с ↔ m/s, Ж ↔ J, Ом ↔ Ω, …). Unknown units stop the build.
- Formulas joined with `, \quad` are shown one equation per line on the formula page (copy keeps your LaTeX).

## Issues found in the two JSON files (please check)
- [ ] **The two files don't match one-to-one.** Different ids in 5 categories (e.g. `flu_01` = Pressure but
      `fld_01` = Density) and 20 formulas that exist in only one file. Matched by meaning; listed in `PAIR` in the script.
- [ ] **English file gives values instead of names** for 6 constants in variable lists (e.g. `G: 6.674e-11 N·m²/kg²`).
      Replaced with names + value: "gravitational constant (6.674 × 10⁻¹¹ N·m²/kg²)".
- [ ] **English file contains Cyrillic** in `wem_08` (`A_{\text{аш}}`, `A_{\text{бүр}}`); "бүр" should probably be "бүх".
- [ ] **Notation differs between files**: power is `N` in the Mongolian file and `P` in the English file; frequency
      `ν` vs `f`; work function `A_{гар}` vs `A_work`. The app follows the Mongolian file.
- [ ] **`thm_02` (МКО):** `p = ⅓ m₀ n v²` should use the mean square speed `\overline{v^2}` (the English file has it).
- [ ] **`em_08` Lorentz force:** `F_L = q v B sin α` gives a negative force for electrons; textbooks write `|q|`.
- [ ] **Incomplete variable lists:** e.g. `thm_02` doesn't explain `v`, `E_k`, `k_B`; `em_08` doesn't explain `l`, `q`, `α`;
      `rel_05` doesn't explain `R`, `G`, `c`. The app shows only the variables listed in the file.
- [ ] **Spelling to confirm:** "тулгуурын **реакцын** хүч" (реакцийн?), "**диракийн** тогтмол" (ħ is usually called the
      reduced Planck constant), "эзэлхүүн" vs "эзлэхүүн" (the image explanations use "эзлэхүүн").
- [ ] **Level:** Maxwell's equations in differential form, Schrödinger, Heisenberg and Einstein's field equations are
      university level. They're shown without a grade; decide whether to keep them for school students.

## Worked examples
Only 23 formulas have "when to use" / worked example / grades (kept from before because the formula is identical).
The others hide those sections. To add more, put an entry in `docs/formulas/extras.json` with the formula id
(shown in the URL, e.g. `/formulas/dynamics/dynamics-06`) and run `npm run formulas`.
