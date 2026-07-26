# Grammarussian

**An interactive, editorial guide to the Russian case system** — adjective &
noun endings, full declension paradigms, prepositions, and a scored quiz. Every
ending, paradigm, and preposition is transcribed **verbatim** from the source
chart _Russian Case Endings: Adjectives and Nouns_ (Singular & Plural), so the
app's coverage is complete and cannot drift from the document.

<p align="center"><strong>Я</strong> · warm paper &amp; espresso · Playfair Display + PT Serif</p>

---

## What it does

Russian marks a word's grammatical role by changing its **ending**. Six cases ×
three genders × singular/plural, for both adjectives and nouns. Grammarussian
turns one reference chart into four connected tools:

| Section                | What you get                                                                                                                                                     |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Reference Tables**   | Both PDF pages reproduced faithfully. Toggle Singular ⇄ Plural, Adjective / Noun / Both, and filter by gender. Endings are **highlighted**; each cell shows the identifying question and the three example words declined into that case, with preposition annotations per case row. |
| **Declension Explorer**| Full paradigms for all 12 example words. Nouns get a Singular/Plural grid; adjectives get M/F/N + Plural columns. Every form is split **stem·ending** with the ending accented, plus audio and transliteration, and visual markers for the accusative animacy rule. |
| **Prepositions**       | Every governing preposition grouped by its case, with English glosses — plus a **reverse lookup** (type a preposition or gloss → see its case). The nominative is noted as taking no preposition. |
| **Practice**           | A scored quiz generated from the dataset. Choose (or type) the correct form; **every distractor is a real form from the same paradigm**. Immediate feedback shows the rule and plays the audio. Score, best streak, and per-case accuracy persist in `localStorage`. |

Global features: **light/dark** editorial theming, a global **Latin
transliteration** toggle, **ru-RU audio** via the Web Speech API (degrades
gracefully when no Russian voice is installed), hash-based routing with
shareable deep links (e.g. `#/tables?case=gen`), and full responsiveness
(desktop wide tables → mobile stacked cards).

## Tech stack

- **Vite 6 + React 18 + TypeScript** (strict)
- **Tailwind CSS v4** via `@tailwindcss/vite`, with CSS-first `@theme` tokens for
  the editorial palette and fonts
- **Self-hosted fonts** via `@fontsource` — Playfair Display (display), PT Serif
  (Cyrillic body/examples), Inter (UI). No external CDN; works offline.
- **Web Speech API** for audio · a deterministic Cyrillic→Latin transliterator
- **`localStorage`** for theme, transliteration, and quiz stats
- **Vitest** for a dataset-integrity test
- **No backend, no router dependency** — the dataset is small, fixed, and
  entirely client-side.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server → http://localhost:5173
npm run build    # type-check + production build → dist/
npm run preview  # serve the production build locally
npm run test     # run the Vitest dataset-integrity suite
```

Requires Node 18+ (developed on Node 22).

## Project structure

```
src/
  main.tsx · App.tsx · index.css        Tailwind + @theme tokens + font imports
  data/grammar.ts                       FULL verified dataset — the single source of truth
  lib/
    translit.ts                         Cyrillic → Latin
    speech.ts                           speechSynthesis wrapper (ru-RU, graceful fallback)
    useLocalStorage.ts · useHashRoute.ts
    settings.tsx                        theme + transliteration context
    quiz.ts                             question + distractor generation from the dataset
  components/
    Header · Nav · ThemeToggle · TranslitToggle
    SpeakButton · WordForm (stem·ending split + highlight + translit + audio)
    Badge · Segmented · PrepositionChip
  pages/
    HomePage · TablesPage · ExplorerPage · PrepositionsPage · PracticePage
tests/
  grammar.test.ts                       asserts every slot + paradigm is complete
```

### The dataset (`src/data/grammar.ts`)

Everything reads from one module, so nothing can diverge from the source:

- `CASES` — the six cases with English/Russian names, usage, identifying
  questions per number/gender/part-of-speech, and governing prepositions.
- `ENDINGS[number][case][gender][pos]` — every ending pattern with its
  hard/soft/stressed variants, including the accusative `= Nom / = Gen` rules.
- `LEXEMES` — the 12 example words with **complete** paradigms (all six cases in
  both numbers; adjectives in all three genders + plural). Each form records the
  grammatical ending to highlight; `∅` marks a zero ending.
- `PREPOSITIONS` — each preposition with the case(s) it governs and a
  case-specific English gloss.

## Data integrity & verification

`npm run test` asserts that:

- every `ENDINGS` slot (number × case × gender × part-of-speech) is populated;
- every lexeme has all six cases in both numbers (adjectives in all three
  genders + plural);
- each ending is a genuine suffix of its form (or an explicit zero ending);
- tricky forms match the source extraction verbatim — `площадью`, `санаториев`,
  `озёр`, `сообщений`, `актрис`, `актёров`, `платьем`, `лекцией`;
- prepositions are present for all governing cases and the nominative has none;
- transliteration is deterministic and the quiz always produces four distinct
  options that include the correct answer.

## Source & credits

All grammatical data is transcribed verbatim from
**`documents/RUSSIAN_CASE_ENDINGS_Adjectives_and_Nouns.pdf`** — a two-page
landscape reference chart (page 1 Singular, page 2 Plural). This app reproduces
and extends that chart; it is intended for language learners.

Built with React, Vite, and Tailwind CSS. No data leaves your browser.
