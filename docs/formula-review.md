# Formula review list (for a physics teacher)

MonPhy has **96 formulas in 9 topics** (`frontend/src/content/formulas/*.ts`). Every formula is a
standard textbook formula, every worked example was calculated by hand, and an automated test
checks that every formula renders correctly in KaTeX and has all fields in both languages.

What a computer **cannot** check is whether the content matches **the Mongolian school curriculum
and textbook conventions**. Please have a physics teacher check the items below. Tick each box
when it's confirmed, or write the correction next to it.

## 1. Symbols: Mongolian textbook conventions
Mongolian textbooks often follow the Russian/Soviet notation. I chose the symbols below; please
confirm they match the textbooks students use.

- [ ] **Work** is written `A` (not `W`): `A = F s cos α`.
- [ ] **Power** is written `P` (some textbooks use `N`): `P = A / t`.
- [ ] **Frequency** is written `ν` (nu) everywhere, not `f`. Lens image distance uses `f`.
- [ ] **Temperature in Celsius** is `t`, in kelvin `T`. Heat formula uses `Δt`.
- [ ] **Latent heat of vaporisation** is `L` (some books use `r`).
- [ ] **Work function** in the photoelectric equation is `A` (was `A_гар`; I removed the Cyrillic
      subscript because it does not display well in the English view).
- [ ] **Binding energy** is `E_b`, **buoyant (Archimedes) force** is `F_A`.
- [ ] **Angular acceleration** is `ε` in `M = Iε` (English books use `α`).
- [ ] **Lens magnification** is `Γ`.
- [ ] **Amount of substance** is `ν` (same letter as frequency, as in Russian/Mongolian books).

## 2. Sign conventions
- [ ] **Thin lens**: `1/F = 1/d + 1/f` with the "real is positive" rule (diverging lens or virtual
      image → negative `F` or `f`). Confirm this is the convention taught.
- [ ] **Faraday's law**: written `ε = −N ΔΦ/Δt`; the example uses the magnitude.
- [ ] **First law of thermodynamics**: `Q = ΔU + A'` where `A'` is work done **by** the gas.
- [ ] **Equilibrium of moments**: clockwise and anticlockwise moments with opposite signs.

## 3. Which grade studies each formula
I assigned grades from general knowledge of the 12-year curriculum. **These are my best guesses
and the most likely thing to need changes.** `13` means university/college.

| Topic | Grades I used | Please check |
|---|---|---|
| Mechanics | speed, gravity, friction, Hooke: 7 · work, power, energy: 8 · acceleration, Newton II: 9–10 · kinematics, momentum, gravitation, centripetal: 10 | [ ] |
| Molecular & thermodynamics | heat, melting, vaporisation, Celsius: 8 · gas laws, first law, efficiency: 11 | [ ] |
| Electricity & magnetism | current, Ohm, power, Joule: 9 · Coulomb, field, capacitors, full circuit: 11 · Lorentz, flux, induction: 12 | [ ] |
| Oscillations, waves, sound | period, frequency, wave speed: 9 · pendulums: 10–11 · harmonic equation, LC circuit, energy: 11 | [ ] |
| Optics | reflection, lenses: 8 · refraction index, total internal reflection, grating: 12 | [ ] |
| Atomic & nuclear | all: 12 (de Broglie also university) | [ ] |
| Hydrostatics & fluids | density, pressure, Pascal, Archimedes: 7 · total pressure: 10 · continuity, Bernoulli, Torricelli: 10 + university | [ ] |
| Statics & rotation | moments, lever: 8 · equilibrium, angular velocity: 10 · moment of inertia, rotational dynamics: **university only** | [ ] |
| Special relativity | 12 + university (total energy, momentum, energy–momentum, velocity addition: university only) | [ ] |

## 4. Formulas I'm less than 100% sure belong in a school app
These are correct physics, but please decide whether to keep them for school students:

- [ ] `statics-moment-of-inertia`, `statics-rotational-newton`, `statics-angular-momentum`,
      `statics-rotational-energy`: usually university level in Mongolia. Keep (marked "University") or remove?
- [ ] `hydrostatics-bernoulli`, `hydrostatics-continuity`, `hydrostatics-torricelli`: are these in the grade 10 programme?
- [ ] `relativity-energy-momentum`, `relativity-velocity-addition`, `relativity-relativistic-momentum`:
      likely beyond grade 12.
- [ ] `electricity-coulomb` uses `|q₁||q₂|` (absolute values) for the magnitude of the force. Some
      textbooks write `q₁q₂`. Confirm the preferred form.
- [ ] `molecular-kelvin` uses `T = t + 273` (exact value 273.15). Confirm 273 is what students use.

## 5. Constants used in examples
`g ≈ 10 m/s²` (examples), `9.8 m/s²` (definition) · `G = 6.67×10⁻¹¹` · `k = 9×10⁹` ·
`R = 8.31` · `k_B = 1.38×10⁻²³` · `N_A = 6.02×10²³` · `h = 6.63×10⁻³⁴` · `c = 3×10⁸` ·
`e = 1.6×10⁻¹⁹` · `m_e = 9.1×10⁻³¹ kg` · `m_p = 1.00728 u`, `m_n = 1.00866 u`, `M(⁴He nucleus) = 4.00151 u` ·
`1 u ≈ 931.5 MeV` · `c(water) = 4200 J/(kg·°C)` · `λ(ice) = 3.4×10⁵ J/kg` · `L(water) = 2.3×10⁶ J/kg` ·
`ρ(copper) = 1.7×10⁻⁸ Ω·m` · hydrogen levels `E₂ = −3.40 eV`, `E₃ = −1.51 eV`.

- [ ] Confirm these match the values in the textbooks (some use `g = 9.8` in examples).

## 6. Mongolian wording
- [ ] Spelling of **"томьёо"** (I used this; some books write "томъёо").
- [ ] Term choices: "хурдатгал", "шилжилт", "хатуулаг", "импульс", "ЦХХ", "индукцлэл",
      "хугарлын илтгэгч", "хагас задралын хугацаа", "Лоренцын коэффициент", "а.м.н" for atomic mass unit.
- [ ] Do the "When to use it" and example texts sound natural to a Mongolian student?

## How to fix something
Each topic is one file in `frontend/src/content/formulas/`. Find the formula by its id (e.g.
`newton-2` in `mechanics.ts`), edit the text, then run `make test`. The test will fail if a formula
no longer renders or a language is missing.
