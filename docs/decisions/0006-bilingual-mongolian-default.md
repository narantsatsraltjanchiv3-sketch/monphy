# 0006. Two languages, Mongolian by default

- **Status:** Accepted
- **Date:** 2026-11-30

## Context
School physics in Mongolia is taught in Mongolian, but university books, the internet and exam
preparation often use English terms. Most physics apps are English-only.

## Decision
- Every screen, poster, formula, dictionary term and tip exists in **Mongolian and English**.
- **Mongolian is the default**; the choice is saved on the device.
- Language-specific details are respected: decimal comma in Mongolian (9,8) and point in English (9.8);
  Cyrillic units (м/с, Н, Ж) vs SI symbols (m/s, N, J); Mongolian subscripts in formulas
  (`F_{үр}`) are shown as English subscripts (`F_f`) in the English view.
- The AI Teacher answers in the language the student writes in, with Mongolian units and decimal commas in Mongolian answers.

## Consequences
- ✅ Students learn the Mongolian terms for school and the English terms for the future.
- ✅ The dictionary and the formula library double as a terminology reference.
- ❌ All content must be written twice and kept in sync; tests check that every item has both languages.
