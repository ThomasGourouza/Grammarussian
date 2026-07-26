import { describe, expect, it } from 'vitest';
import {
  ADJECTIVES,
  CASES,
  ENDINGS,
  GENDERS,
  LEXEMES,
  NOUNS,
  NUMBERS,
  PARTS_OF_SPEECH,
  PREPOSITIONS,
  prepositionsForCase,
  type CaseId,
  type GrammaticalNumber,
} from '../src/data/grammar';
import { transliterate } from '../src/lib/translit';
import { splitForm } from '../src/components/WordForm';
import { buildRound, DEFAULT_FILTERS } from '../src/lib/quiz';

describe('cases', () => {
  it('has all six cases in canonical order', () => {
    expect(CASES.map((c) => c.id)).toEqual([
      'nom',
      'gen',
      'dat',
      'acc',
      'inst',
      'prep',
    ]);
  });

  it('gives an identifying question for every number × gender × part of speech', () => {
    for (const c of CASES) {
      for (const number of NUMBERS) {
        for (const g of GENDERS) {
          for (const pos of PARTS_OF_SPEECH) {
            const q = c.questions[number][g][pos];
            expect(q, `${c.id}/${number}/${g}/${pos}`).toBeTruthy();
          }
        }
      }
    }
  });
});

describe('endings matrix', () => {
  it('populates every number × case × gender × part-of-speech slot', () => {
    for (const number of NUMBERS) {
      for (const c of CASES) {
        for (const g of GENDERS) {
          for (const pos of PARTS_OF_SPEECH) {
            const cell = ENDINGS[number][c.id][g][pos];
            expect(cell, `${number}/${c.id}/${g}/${pos}`).toBeDefined();
            expect(cell.pattern.length).toBeGreaterThan(0);
            // A cell is valid if it has explicit variants OR is a special
            // accusative rule (which has no endings of its own).
            const valid = cell.variants.length > 0 || Boolean(cell.special);
            expect(valid, `${number}/${c.id}/${g}/${pos} has no content`).toBe(
              true,
            );
          }
        }
      }
    }
  });
});

describe('lexemes', () => {
  it('has exactly 12 example words (3 adjectives + 9 nouns)', () => {
    expect(ADJECTIVES).toHaveLength(3);
    expect(NOUNS).toHaveLength(9);
    expect(LEXEMES).toHaveLength(12);
  });

  it('has three nouns per gender', () => {
    for (const g of GENDERS) {
      expect(NOUNS.filter((n) => n.gender === g)).toHaveLength(3);
    }
  });

  it('gives every noun all six cases in both numbers', () => {
    for (const noun of NOUNS) {
      for (const number of NUMBERS) {
        for (const c of CASES) {
          const form = noun.forms[number][c.id];
          expect(form?.form, `${noun.id}/${number}/${c.id}`).toBeTruthy();
          expect(form.ending, `${noun.id}/${number}/${c.id} ending`).toBeDefined();
        }
      }
    }
  });

  it('gives every adjective all six cases in three genders (singular) and plural', () => {
    for (const adj of ADJECTIVES) {
      for (const g of GENDERS) {
        for (const c of CASES) {
          const form = adj.forms.singular[g][c.id];
          expect(form?.form, `${adj.id}/sg/${g}/${c.id}`).toBeTruthy();
        }
      }
      for (const c of CASES) {
        const form = adj.forms.plural[c.id];
        expect(form?.form, `${adj.id}/pl/${c.id}`).toBeTruthy();
      }
    }
  });

  it('keeps each ending a true suffix of its form (or a zero ending)', () => {
    const check = (
      form: { form: string; ending: string },
      label: string,
    ) => {
      if (form.ending === '∅' || form.ending === '') return;
      expect(
        form.form.endsWith(form.ending),
        `${label}: "${form.form}" should end with "${form.ending}"`,
      ).toBe(true);
    };
    for (const noun of NOUNS) {
      for (const number of NUMBERS) {
        for (const c of CASES) {
          check(noun.forms[number][c.id], `${noun.id}/${number}/${c.id}`);
        }
      }
    }
    for (const adj of ADJECTIVES) {
      for (const g of GENDERS) {
        for (const c of CASES) {
          check(adj.forms.singular[g][c.id], `${adj.id}/sg/${g}/${c.id}`);
        }
      }
      for (const c of CASES) {
        check(adj.forms.plural[c.id], `${adj.id}/pl/${c.id}`);
      }
    }
  });
});

describe('spot-checks against the source extraction', () => {
  const cases: [string, GrammaticalNumber, CaseId, string][] = [
    ['ploshchad', 'singular', 'inst', 'площадью'],
    ['sanatorij', 'plural', 'gen', 'санаториев'],
    ['ozero', 'plural', 'gen', 'озёр'],
    ['soobshchenie', 'plural', 'gen', 'сообщений'],
    ['aktrisa', 'plural', 'gen', 'актрис'],
    ['akter', 'plural', 'acc', 'актёров'], // animate = genitive
    ['plate', 'singular', 'inst', 'платьем'],
    ['lekciya', 'singular', 'inst', 'лекцией'],
  ];
  it.each(cases)('%s %s %s → %s', (id, number, caseId, expected) => {
    const noun = NOUNS.find((n) => n.id === id)!;
    expect(noun.forms[number][caseId].form).toBe(expected);
  });

  it('declines the stressed adjective большой correctly (masc inst → большим)', () => {
    const big = ADJECTIVES.find((a) => a.id === 'bolshoj')!;
    expect(big.forms.singular.masculine.inst.form).toBe('большим');
    expect(big.forms.singular.feminine.nom.form).toBe('большая');
    expect(big.forms.plural.gen.form).toBe('больших');
  });
});

describe('prepositions', () => {
  it('lists prepositions for every governing case', () => {
    for (const c of CASES) {
      const preps = prepositionsForCase(c.id);
      if (c.id === 'nom') {
        expect(preps).toHaveLength(0);
      } else {
        expect(preps.length, `${c.id} should have prepositions`).toBeGreaterThan(
          0,
        );
      }
    }
  });

  it('gives every preposition at least one case and a gloss', () => {
    for (const p of PREPOSITIONS) {
      expect(p.uses.length).toBeGreaterThan(0);
      for (const u of p.uses) {
        expect(u.gloss.length).toBeGreaterThan(0);
      }
    }
  });

  it('mirrors the CASES.prepositions list with the PREPOSITIONS table', () => {
    for (const c of CASES) {
      const fromTable = prepositionsForCase(c.id).map((x) => x.preposition.ru);
      for (const ru of c.prepositions) {
        expect(fromTable, `${c.id} missing ${ru}`).toContain(ru);
      }
    }
  });
});

describe('transliteration', () => {
  it('is deterministic and covers the tricky letters', () => {
    expect(transliterate('озёр')).toBe(transliterate('озёр'));
    expect(transliterate('щ')).toBe('shch');
    expect(transliterate('ё')).toBe('yo');
    expect(transliterate('Москва')).toBe('Moskva');
  });
});

describe('WordForm split', () => {
  it('splits stem and ending, and flags zero endings', () => {
    expect(splitForm({ form: 'актёра', ending: 'а' })).toMatchObject({
      stem: 'актёр',
      ending: 'а',
      zero: false,
    });
    expect(splitForm({ form: 'озёр', ending: '∅' })).toMatchObject({
      stem: 'озёр',
      ending: '',
      zero: true,
    });
  });
});

describe('quiz generation', () => {
  it('builds a full round with four distinct options each', () => {
    const round = buildRound(DEFAULT_FILTERS, 10);
    expect(round).toHaveLength(10);
    for (const q of round) {
      expect(q.options).toHaveLength(4);
      const unique = new Set(q.options.map((o) => o.form));
      expect(unique.size, `duplicate options for ${q.key}`).toBe(4);
      expect(q.options.map((o) => o.form)).toContain(q.correct.form);
    }
  });
});
