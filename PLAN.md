# Grammarussian — Interactive Russian Case-Endings App

## Context

The user wants **Grammarussian**, an interactive, beautiful, practical web app that teaches the Russian
case system, built **entirely** from `documents/RUSSIAN_CASE_ENDINGS_Adjectives_and_Nouns.pdf`.

The project is **greenfield** — the repo currently contains only the PDF and a fresh `git init`. There is
no code to integrate with. The PDF's two landscape pages have been fully extracted to clean Unicode and
verified (the custom display font made rendered images blurry, but `pdftotext` via PyMuPDF gave exact text):

- **Page 1 — Singular**, **Page 2 — Plural**. Same grid on both: columns = **Masculine / Feminine / Neuter**,
  each split into **Adjective** and **Noun**; rows = the **6 cases** (Nominative, Genitive, Dative,
  Accusative, Instrumental, Prepositional). Each cell gives the **ending pattern** (hard/soft/stressed
  variants), the **identifying questions** (Какой? Кто? Что?…), and **3 example words**. A left column lists
  the **prepositions** that govern each case.

The dataset is small, fixed, and self-contained → **no backend**. Decisions confirmed with the user:
**React + Vite + TypeScript + Tailwind** project · **all four sections** (Reference Tables, Declension
Explorer, Prepositions, Practice/Quiz) · **Editorial & elegant** visual direction · audio + transliteration
built into every section.

**Outcome:** a polished single-page app that reproduces both PDF tables faithfully, lets learners explore
full declension paradigms, look up prepositions by case, and drill with a scored quiz — all from the
document's own data, so coverage is complete and accurate.

---

## The source data (verified — this is the single source of truth)

**Example lexemes (12), exactly as in the PDF:**
- Adjectives (3 patterns): `красивый` (hard, "beautiful") · `вчерашний` (soft, "yesterday's") · `большой` (stressed, "big")
- Masc nouns: `актёр` (animate, hard) · `спектакль` (inanimate, soft -ь) · `санаторий` (inanimate, -й)
- Fem nouns: `актриса` (animate, -а) · `лекция` (inanimate, -ия) · `площадь` (inanimate, -ь)
- Neut nouns: `платье` (-ье) · `сообщение` (-ие) · `озеро` (-о)

**Endings — Singular** (masc-adj / masc-noun · fem-adj / fem-noun · neut-adj / neut-noun):
- NOM: ый·ий·ой / cons·й·ь · ая·яя / а·я·ь · ое·ее / о·е
- GEN: ого·его / а·я · ой·ей / ы·и · ого·его / а·я
- DAT: ому·ему / у·ю · ой·ей / е·и · ому·ему / у·ю
- ACC: anim=Gen, inanim=Nom / anim=Gen, inanim=Nom · ую·юю / у·ю·ь · =Nom / =Nom
- INST: ым·им / ом·ем · ой·ей / ой·ей·ю · ым·им / ом·ем
- PREP: ом·ем / е·и·у · ой·ей / е·и · ом·ем / е·и

**Endings — Plural** (adj same across genders):
- NOM: ые·ие / masc и·ы·а·я · fem и·ы · neut а·я
- GEN: ых·их / masc ов·ев·ей · fem ∅·ь·ей·ий · neut ∅·ей·ий·ев
- DAT: ым·им / ам·ям (all nouns)
- ACC: anim=Gen, inanim=Nom (adj+noun)
- INST: ыми·ими / ами·ями
- PREP: ых·их / ах·ях

**Prepositions by case** (union of both pages):
- Genitive: из, из-за, без, с, от, до, у, около, напротив, для, после, против, вместо, во время, кроме, возле
- Dative: к, по, благодаря, согласно
- Accusative: в, на, через, за, под, несмотря на
- Instrumental: с, за, над, под, перед, рядом с, между
- Prepositional: в, на, о, об, при
- Nominative: — (subject; no preposition)

**Full paradigms** (all 12 words × 6 cases × sing/plural, incl. adjective gender forms) are directly present
in the extraction — e.g. `площадь`→Inst.sg `площадью`, `санаторий`→Gen.pl `санаториев`, `озеро`→Gen.pl `озёр`,
`сообщение`→Gen.pl `сообщений`, `актриса`→Gen.pl `актрис`. These get encoded verbatim in `grammar.ts`.

---

## Tech stack

- **Vite + React 18 + TypeScript** (`npm create vite@latest . -- --template react-ts`)
- **Tailwind CSS v4** via `@tailwindcss/vite` (CSS-first `@theme` tokens for the editorial palette/fonts)
- **Self-hosted fonts** via `@fontsource` (no external CDN — works offline / file-hosted):
  - Display serif: **Playfair Display** · Cyrillic body/examples: **PT Serif** (ParaType, superb Cyrillic) · UI labels: **Inter**
- **No router dependency** — a tiny `useHashRoute` hook drives section switching + shareable `#/tables` links + back-button support
- **Web Speech API** (`speechSynthesis`, ru-RU) for audio; deterministic **Cyrillic→Latin** util for transliteration
- **localStorage** for theme, transliteration toggle, and quiz stats
- **Vitest** for a small dataset-integrity test (senior-fullstack rigor)

---

## Project structure

```
src/
  main.tsx · App.tsx · index.css        (Tailwind + @theme tokens + font imports)
  data/grammar.ts                       ← FULL verified dataset (types + cases + endings + prepositions + 12 paradigms)
  lib/
    translit.ts                         (Cyrillic→Latin)
    speech.ts                           (speechSynthesis wrapper, graceful if no ru voice)
    useLocalStorage.ts · useHashRoute.ts
    quiz.ts                             (question + distractor generation from the dataset)
  components/
    Header.tsx · Nav.tsx · ThemeToggle.tsx · TranslitToggle.tsx
    SpeakButton.tsx · WordForm.tsx (stem·ending split + highlight + translit + audio)
    Badge.tsx (case/gender/animacy) · Segmented.tsx (control)
  pages/
    HomePage.tsx · TablesPage.tsx · ExplorerPage.tsx · PrepositionsPage.tsx · PracticePage.tsx
tests/ grammar.test.ts                  (asserts every slot + paradigm is complete)
README.md
```

**Data model (`grammar.ts`):** typed `Gender · PartOfSpeech · GrammaticalNumber · CaseId`; `CASES[]`
(id, nameEn, nameRu, usage, questions-per-gender/pos, prepositions); `ENDINGS[number][case][gender][pos]`
(pattern string + variants); `LEXEMES[]` (lemma, gloss, translit, animacy, stemType, and full
`forms.singular/plural` — adjectives keyed by gender). Table cells, explorer, and quiz all read from this
one module, so nothing can drift from the source.

---

## Pages / features

**Home** — Sets the editorial tone. App title + one-paragraph intro to "what cases are." Six elegant case
cards: nameEn / nameRu, one-line usage, the identifying questions, preposition count. Cards deep-link into
Tables. Includes the animate/inanimate accusative rule as a highlighted note.

**Reference Tables** (the core — reproduces both PDF pages, enhanced) — Controls: **Singular⇄Plural**,
**Adjective / Noun / Both**, **gender filter**. Renders the case×gender×POS matrix: each cell shows the
identifying question(s), the ending pattern with **endings highlighted** (hard/soft/stressed split), and the
example word(s) with the ending portion accented + speak + translit. Preposition chips annotate each case
row. Desktop = faithful wide table; mobile = stacked per-case cards (`overflow-x` scroll fallback).

**Declension Explorer** — Pick one of the 12 lexemes (grouped Adjectives / M / F / N nouns, with glosses).
Nouns → paradigm grid rows=6 cases, cols=Singular/Plural, each form split **stem·ending** with ending
highlighted; animacy note + visual markers where Acc=Nom or Acc=Gen. Adjectives → gender columns (M/F/N) for
singular plus a plural column. Every form has audio + transliteration.

**Prepositions** — Each governing case as a section: name, questions, and its prepositions as chips with
short English glosses (из = from, без = without, …). Nominative noted as "no preposition." Includes a
searchable **preposition → case** reverse lookup.

**Practice / Quiz** — Questions generated from the dataset: given a word + target case + number (motivated
by a preposition where natural), choose the correct form/ending from 4 options; **distractors are other real
forms of the same paradigm** (pedagogically strong). Immediate feedback with the rule + audio of the correct
form. Optional "type the answer" mode (normalized compare). Filters by POS/gender/case/number; score, streak,
per-case accuracy persisted in localStorage; end-of-round summary.

**Global** — Header with nav + **light/dark** toggle + global **transliteration** toggle; responsive;
accessible (semantic `<table>`, aria labels, keyboard-navigable quiz). Restrained editorial motion (CSS
transitions; subtle fade on section change).

**Design system** — Editorial/museum feel: warm paper light theme (`#FAF7F2` bg, `#1F1B16` ink, hairline
`#E0D8CC` rules) + espresso dark theme; muted berry/rose accent (a refined nod to the PDF's magenta) for
highlighted endings; distinct-but-muted gender hues (masc slate-blue, fem berry, neut warm amber). Playfair
display headings, PT Serif Cyrillic, hairline table rules, generous whitespace.

---

## Coverage checklist (PDF element → where it lives)

- Singular table → Tables (Singular) · Plural table → Tables (Plural)
- All 6 cases × 3 genders × adj+noun endings → Tables + Explorer
- Case questions (Какой?…) → Tables cells + Home cards + Prepositions
- 12 example words + full paradigms → Explorer + Tables + Quiz
- Prepositions per case → Prepositions page + Tables row annotations
- Animate/inanimate accusative rule → Home note + Tables ACC cell + Explorer marker
- Hard/soft/stressed & noun subtypes → the 3 examples per cell + Explorer pattern labels

---

## Verification

1. `npm install && npm run dev` → open `http://localhost:5173`; click through all five sections, toggle
   Singular/Plural, POS, genders, theme, and transliteration; play audio; run a quiz round.
2. `npm run build && npm run preview` → confirm the production build renders.
3. `npm run test` (Vitest) → dataset-integrity test: every `ENDINGS` slot populated, every lexeme has all 6
   cases in both numbers (adjectives all 3 genders), prepositions present for all governing cases.
4. Spot-check tricky forms against the extraction: `площадью`, `санаториев`, `озёр`, `сообщений`, `актрис`.
5. Screenshot key screens (via the run/Playwright flow) to confirm the editorial styling renders as intended.
6. `README.md` documents run/build/test commands and credits the source PDF.
