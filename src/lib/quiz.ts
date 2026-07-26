import {
  type CaseId,
  type Gender,
  type GrammaticalNumber,
  type Lexeme,
  type PartOfSpeech,
  type WordForm,
  ADJECTIVES,
  CASE_BY_ID,
  GENDERS,
  LEXEMES,
  NOUNS,
  prepositionsForCase,
} from '../data/grammar';

export interface QuizFilters {
  pos: PartOfSpeech[];
  genders: Gender[];
  cases: CaseId[];
  numbers: GrammaticalNumber[];
}

export const DEFAULT_FILTERS: QuizFilters = {
  pos: ['adjective', 'noun'],
  genders: [...GENDERS],
  cases: ['gen', 'dat', 'acc', 'inst', 'prep'], // nominative is the given form
  numbers: ['singular', 'plural'],
};

export interface QuizSlot {
  lexeme: Lexeme;
  number: GrammaticalNumber;
  caseId: CaseId;
  /** Only meaningful for adjectives; nouns ignore it. */
  gender: Gender;
}

export interface QuizQuestion {
  key: string;
  lexeme: Lexeme;
  number: GrammaticalNumber;
  caseId: CaseId;
  gender: Gender;
  /** A preposition that motivates the case, when one exists. */
  preposition?: string;
  correct: WordForm;
  /** 4 shuffled options including the correct one. */
  options: WordForm[];
}

/** The nominative form used as the "given" word in a prompt. */
export function nominativeOf(
  lexeme: Lexeme,
  number: GrammaticalNumber,
  gender: Gender,
): WordForm {
  if (lexeme.pos === 'adjective') {
    return number === 'singular'
      ? lexeme.forms.singular[gender].nom
      : lexeme.forms.plural.nom;
  }
  return lexeme.forms[number].nom;
}

/** The target form for a slot. */
export function formForSlot(slot: QuizSlot): WordForm {
  const { lexeme, number, caseId, gender } = slot;
  if (lexeme.pos === 'adjective') {
    return number === 'singular'
      ? lexeme.forms.singular[gender][caseId]
      : lexeme.forms.plural[caseId];
  }
  return lexeme.forms[number][caseId];
}

/** Every distinct inflected form in a lexeme's paradigm (for distractors). */
function allForms(lexeme: Lexeme): WordForm[] {
  const out: WordForm[] = [];
  if (lexeme.pos === 'adjective') {
    for (const g of GENDERS) {
      for (const cf of Object.values(lexeme.forms.singular[g])) out.push(cf);
    }
    for (const cf of Object.values(lexeme.forms.plural)) out.push(cf);
  } else {
    for (const cf of Object.values(lexeme.forms.singular)) out.push(cf);
    for (const cf of Object.values(lexeme.forms.plural)) out.push(cf);
  }
  return out;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Build the list of slots that satisfy the current filters. */
export function slotsForFilters(filters: QuizFilters): QuizSlot[] {
  const slots: QuizSlot[] = [];
  const pool: Lexeme[] = LEXEMES.filter((l) => filters.pos.includes(l.pos));
  for (const lexeme of pool) {
    for (const number of filters.numbers) {
      for (const caseId of filters.cases) {
        if (lexeme.pos === 'adjective') {
          if (number === 'plural') {
            // Plural adjectives are gender-independent — one slot, filtered by
            // whether ANY selected gender applies (they always do here).
            if (filters.genders.length > 0) {
              slots.push({ lexeme, number, caseId, gender: 'masculine' });
            }
          } else {
            for (const gender of filters.genders) {
              slots.push({ lexeme, number, caseId, gender });
            }
          }
        } else {
          if (filters.genders.includes(lexeme.gender)) {
            slots.push({ lexeme, number, caseId, gender: lexeme.gender });
          }
        }
      }
    }
  }
  return slots;
}

/** Generate a single quiz question (with 4 distinct options) from a slot. */
export function questionFromSlot(slot: QuizSlot, index: number): QuizQuestion {
  const correct = formForSlot(slot);

  // Distractors: other real forms of the same paradigm, distinct from correct.
  const candidates = allForms(slot.lexeme)
    .filter((wf) => wf.form !== correct.form)
    .filter(
      (wf, i, arr) => arr.findIndex((x) => x.form === wf.form) === i, // dedupe
    );
  const distractors = shuffle(candidates).slice(0, 3);

  const options = shuffle([correct, ...distractors]);

  const prepUses = prepositionsForCase(slot.caseId);
  const preposition =
    prepUses.length > 0 && Math.random() < 0.75
      ? pick(prepUses).preposition.ru
      : undefined;

  return {
    key: `${slot.lexeme.id}:${slot.number}:${slot.gender}:${slot.caseId}:${index}`,
    lexeme: slot.lexeme,
    number: slot.number,
    caseId: slot.caseId,
    gender: slot.gender,
    preposition,
    correct,
    options,
  };
}

/** Produce a shuffled round of N questions honoring the filters. */
export function buildRound(filters: QuizFilters, count: number): QuizQuestion[] {
  let slots = slotsForFilters(filters);
  if (slots.length === 0) slots = slotsForFilters(DEFAULT_FILTERS);
  const shuffled = shuffle(slots);
  // If we need more questions than unique slots, cycle through again.
  const chosen: QuizSlot[] = [];
  while (chosen.length < count) {
    chosen.push(...shuffled);
  }
  return chosen.slice(0, count).map((s, i) => questionFromSlot(s, i));
}

/** Normalize a typed answer for comparison (case, whitespace, ё↔е, stress). */
export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[´`’‘]/g, '')
    .replace(/\s+/g, ' ');
}

export function answersMatch(a: string, b: string): boolean {
  return normalizeAnswer(a) === normalizeAnswer(b);
}

/** Human-readable label for the case, e.g. "Genitive singular". */
export function slotLabel(caseId: CaseId, number: GrammaticalNumber): string {
  return `${CASE_BY_ID[caseId].nameEn} ${number}`;
}

export const ADJECTIVE_COUNT = ADJECTIVES.length;
export const NOUN_COUNT = NOUNS.length;
