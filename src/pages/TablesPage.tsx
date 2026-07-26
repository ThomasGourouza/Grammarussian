import { useEffect, useRef, useState } from 'react';
import {
  CASES,
  ENDINGS,
  GENDER_LABEL,
  cellForms,
  prepositionsForCase,
  type CaseId,
  type EndingCell,
  type Gender,
  type GrammaticalNumber,
  type PartOfSpeech,
} from '../data/grammar';
import type { Route } from '../lib/useHashRoute';
import { Segmented } from '../components/Segmented';
import { WordForm } from '../components/WordForm';
import { genderTone } from '../components/Badge';

type PosFilter = 'both' | PartOfSpeech;
type GenderFilter = 'all' | Gender;

const GENDER_TEXT: Record<Gender, string> = {
  masculine: 'text-masc',
  feminine: 'text-fem',
  neuter: 'text-neut',
};
const GENDER_BORDER: Record<Gender, string> = {
  masculine: 'border-t-masc',
  feminine: 'border-t-fem',
  neuter: 'border-t-neut',
};

function EndingPattern({ cell }: { cell: EndingCell }) {
  if (cell.special) {
    return (
      <span className="font-sans text-xs leading-relaxed font-medium text-muted italic">
        {cell.pattern}
      </span>
    );
  }
  return (
    <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
      {cell.variants.map((v, i) => (
        <span
          key={i}
          className="inline-flex items-center rounded-md bg-accent-soft px-1.5 py-0.5 font-serif text-sm font-bold text-accent-ink"
          lang="ru"
        >
          {v === '∅' ? '∅' : `-${v}`}
        </span>
      ))}
    </span>
  );
}

function ExampleForms({
  number,
  gender,
  pos,
  caseId,
}: {
  number: GrammaticalNumber;
  gender: Gender;
  pos: PartOfSpeech;
  caseId: CaseId;
}) {
  const forms = cellForms(number, gender, pos, caseId);
  return (
    <ul className="space-y-0.5">
      {forms.map(({ lexeme, form }) => (
        <li key={lexeme.id} className="flex items-center">
          <WordForm word={form} size="sm" />
        </li>
      ))}
    </ul>
  );
}

function Cell({
  number,
  gender,
  pos,
  caseId,
}: {
  number: GrammaticalNumber;
  gender: Gender;
  pos: PartOfSpeech;
  caseId: CaseId;
}) {
  const cell = ENDINGS[number][caseId][gender][pos];
  const question = CASES.find((c) => c.id === caseId)!.questions[number][gender][pos];
  return (
    <div className="space-y-2">
      <p className="font-serif text-xs text-faint" lang="ru">
        {question}
      </p>
      <EndingPattern cell={cell} />
      <ExampleForms number={number} gender={gender} pos={pos} caseId={caseId} />
    </div>
  );
}

export function TablesPage({ route }: { route: Route }) {
  const [number, setNumber] = useState<GrammaticalNumber>('singular');
  const [pos, setPos] = useState<PosFilter>('both');
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('all');
  const [highlightCase, setHighlightCase] = useState<CaseId | null>(null);
  const rowRefs = useRef<Record<string, HTMLElement | null>>({});

  // Deep link: #/tables?case=gen highlights & scrolls to that case.
  useEffect(() => {
    const c = route.params.get('case') as CaseId | null;
    if (c && CASES.some((x) => x.id === c)) {
      setHighlightCase(c);
      const el = rowRefs.current[c];
      if (el) {
        window.setTimeout(
          () => el.scrollIntoView({ behavior: 'smooth', block: 'center' }),
          120,
        );
      }
      const t = window.setTimeout(() => setHighlightCase(null), 2600);
      return () => window.clearTimeout(t);
    }
  }, [route.params]);

  const genders: Gender[] =
    genderFilter === 'all'
      ? ['masculine', 'feminine', 'neuter']
      : [genderFilter];
  const posList: PartOfSpeech[] =
    pos === 'both' ? ['adjective', 'noun'] : [pos];

  return (
    <div className="space-y-8">
      <header className="animate-rise">
        <p className="font-sans text-xs font-semibold tracking-[0.22em] text-accent uppercase">
          Reference Tables
        </p>
        <h1 className="mt-3 font-display text-3xl font-black sm:text-4xl">
          Case endings, at a glance
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-muted">
          Both pages of the source chart, reproduced faithfully. Each cell gives
          the identifying question, the ending pattern with{' '}
          <span className="rounded bg-accent-soft px-1 font-bold text-accent-ink">
            endings highlighted
          </span>
          , and the three example words declined into that case.
        </p>
      </header>

      {/* Controls */}
      <div className="sticky top-[104px] z-20 -mx-4 flex flex-wrap items-center gap-3 border-y border-rule bg-paper/90 px-4 py-3 backdrop-blur sm:top-[112px] sm:rounded-xl sm:border sm:px-4">
        <Segmented
          ariaLabel="Number"
          value={number}
          onChange={setNumber}
          options={[
            { value: 'singular', label: 'Singular' },
            { value: 'plural', label: 'Plural' },
          ]}
        />
        <Segmented
          ariaLabel="Part of speech"
          value={pos}
          onChange={setPos}
          size="sm"
          options={[
            { value: 'both', label: 'Both' },
            { value: 'adjective', label: 'Adjective' },
            { value: 'noun', label: 'Noun' },
          ]}
        />
        <Segmented
          ariaLabel="Gender filter"
          value={genderFilter}
          onChange={setGenderFilter}
          size="sm"
          options={[
            { value: 'all', label: 'All genders' },
            { value: 'masculine', label: 'M' },
            { value: 'feminine', label: 'F' },
            { value: 'neuter', label: 'N' },
          ]}
        />
      </div>

      {/* ── Desktop: wide semantic table ── */}
      <div className="thin-scroll hidden overflow-x-auto lg:block">
        <table className="w-full border-collapse">
          <caption className="sr-only">
            Russian {pos === 'both' ? 'adjective and noun' : pos} case endings,{' '}
            {number}
          </caption>
          <thead>
            <tr>
              <th className="w-52 border-b border-rule px-3 py-3 text-left align-bottom">
                <span className="font-sans text-xs tracking-widest text-faint uppercase">
                  Case
                </span>
              </th>
              {genders.map((g) => (
                <th
                  key={g}
                  colSpan={posList.length}
                  className={`border-b-2 border-rule px-3 py-2 text-center ${GENDER_TEXT[g]}`}
                >
                  <span className="font-display text-lg font-bold">
                    {GENDER_LABEL[g]}
                  </span>
                </th>
              ))}
            </tr>
            <tr>
              <th className="border-b border-rule" />
              {genders.map((g) =>
                posList.map((p) => (
                  <th
                    key={`${g}-${p}`}
                    className="border-b border-rule px-3 py-2 text-left"
                  >
                    <span className="font-sans text-xs font-semibold tracking-wide text-muted uppercase">
                      {p === 'adjective' ? 'Adjective' : 'Noun'}
                    </span>
                  </th>
                )),
              )}
            </tr>
          </thead>
          <tbody>
            {CASES.map((c) => {
              const preps = prepositionsForCase(c.id);
              const active = highlightCase === c.id;
              return (
                <tr
                  key={c.id}
                  ref={(el) => {
                    rowRefs.current[c.id] = el;
                  }}
                  className={`align-top transition-colors ${
                    active ? 'bg-accent-soft/60' : 'hover:bg-raised'
                  }`}
                >
                  <th className="border-b border-rule px-3 py-4 text-left">
                    <span className="font-sans text-[0.65rem] font-semibold tracking-widest text-faint uppercase">
                      {c.abbr}
                    </span>
                    <span className="mt-0.5 block font-display text-lg font-bold">
                      {c.nameEn}
                    </span>
                    <span className="block font-serif text-xs text-muted" lang="ru">
                      {c.nameRu}
                    </span>
                    {preps.length > 0 ? (
                      <span className="mt-2 flex flex-wrap gap-1">
                        {preps.map(({ preposition }) => (
                          <span
                            key={preposition.id}
                            className="rounded bg-raised px-1.5 py-0.5 font-serif text-xs text-muted"
                            lang="ru"
                          >
                            {preposition.ru}
                          </span>
                        ))}
                      </span>
                    ) : (
                      <span className="mt-2 block font-sans text-[0.7rem] text-faint italic">
                        no preposition
                      </span>
                    )}
                  </th>
                  {genders.map((g) =>
                    posList.map((p) => (
                      <td
                        key={`${c.id}-${g}-${p}`}
                        className={`border-b border-rule px-3 py-4 ${GENDER_BORDER[g]} border-t-2`}
                      >
                        <Cell
                          number={number}
                          gender={g}
                          pos={p}
                          caseId={c.id}
                        />
                      </td>
                    )),
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ── Mobile / tablet: stacked per-case cards ── */}
      <div className="space-y-5 lg:hidden">
        {CASES.map((c) => {
          const preps = prepositionsForCase(c.id);
          const active = highlightCase === c.id;
          return (
            <section
              key={c.id}
              ref={(el) => {
                rowRefs.current[c.id] = el;
              }}
              className={`overflow-hidden rounded-xl border bg-surface transition-colors ${
                active ? 'border-accent shadow-md' : 'border-rule'
              }`}
            >
              <div className="border-b border-rule bg-raised px-4 py-3">
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <span className="font-sans text-[0.65rem] font-semibold tracking-widest text-faint uppercase">
                      {c.abbr}
                    </span>
                    <h2 className="font-display text-xl font-bold">
                      {c.nameEn}{' '}
                      <span
                        className="font-serif text-sm font-normal text-muted"
                        lang="ru"
                      >
                        · {c.nameRu}
                      </span>
                    </h2>
                  </div>
                </div>
                {preps.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {preps.map(({ preposition }) => (
                      <span
                        key={preposition.id}
                        className="rounded bg-surface px-1.5 py-0.5 font-serif text-xs text-muted"
                        lang="ru"
                      >
                        {preposition.ru}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-1 font-sans text-xs text-faint italic">
                    no preposition — the subject
                  </p>
                )}
              </div>
              <div className="divide-y divide-rule">
                {genders.map((g) => (
                  <div key={g} className="px-4 py-3">
                    <h3
                      className={`mb-2 font-display text-base font-bold ${GENDER_TEXT[g]}`}
                    >
                      {GENDER_LABEL[g]}
                    </h3>
                    <div
                      className={`grid gap-4 ${posList.length > 1 ? 'sm:grid-cols-2' : ''}`}
                    >
                      {posList.map((p) => (
                        <div key={p}>
                          <p className="mb-1 font-sans text-[0.7rem] font-semibold tracking-wide text-faint uppercase">
                            {p === 'adjective' ? 'Adjective' : 'Noun'}
                          </p>
                          <Cell
                            number={number}
                            gender={g}
                            pos={p}
                            caseId={c.id}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rule pt-4 font-sans text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-md bg-accent-soft px-1.5 py-0.5 font-serif font-bold text-accent-ink">
            -ый
          </span>
          highlighted ending pattern
        </span>
        <span className="flex items-center gap-2">
          <span className="font-serif font-bold text-accent"> end</span>
          accented ending on example words
        </span>
        <span className="flex items-center gap-2">
          <span className="font-serif font-bold text-accent">∅</span>
          zero ending
        </span>
        {(['masculine', 'feminine', 'neuter'] as Gender[]).map((g) => (
          <span key={g} className="flex items-center gap-1.5">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                genderTone(g) === 'masc'
                  ? 'bg-masc'
                  : genderTone(g) === 'fem'
                    ? 'bg-fem'
                    : 'bg-neut'
              }`}
            />
            {GENDER_LABEL[g]}
          </span>
        ))}
      </div>
    </div>
  );
}
