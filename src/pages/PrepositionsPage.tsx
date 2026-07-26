import { useMemo, useState } from 'react';
import {
  CASES,
  PREPOSITIONS,
  prepositionsForCase,
  type CaseId,
} from '../data/grammar';
import { PrepositionChip } from '../components/PrepositionChip';
import { SpeakButton } from '../components/SpeakButton';
import { Badge } from '../components/Badge';
import { transliterate } from '../lib/translit';
import { normalizeAnswer } from '../lib/quiz';

const CASE_ACCENT: Record<CaseId, string> = {
  nom: 'text-muted',
  gen: 'text-masc',
  dat: 'text-neut',
  acc: 'text-accent',
  inst: 'text-fem',
  prep: 'text-ink',
};

export function PrepositionsPage() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = normalizeAnswer(query);
    if (!q) return [];
    return PREPOSITIONS.filter((p) => {
      const ru = normalizeAnswer(p.ru);
      const latin = normalizeAnswer(transliterate(p.ru));
      const glosses = p.uses.map((u) => u.gloss.toLowerCase()).join(' ');
      return ru.includes(q) || latin.includes(q) || glosses.includes(q);
    });
  }, [query]);

  const governingCases = CASES.filter((c) => c.id !== 'nom');

  return (
    <div className="space-y-10">
      <header className="animate-rise">
        <p className="font-sans text-xs font-semibold tracking-[0.22em] text-accent uppercase">
          Prepositions
        </p>
        <h1 className="mt-3 font-display text-3xl font-black sm:text-4xl">
          Which case does it take?
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-muted">
          A preposition forces its object into a particular case. Here they are
          grouped by the case they govern — and a reverse lookup to go from a
          preposition straight to its case.
        </p>
      </header>

      {/* Reverse lookup */}
      <section className="rounded-2xl border border-rule bg-surface p-5 sm:p-6">
        <label
          htmlFor="prep-search"
          className="font-sans text-xs font-semibold tracking-widest text-faint uppercase"
        >
          Reverse lookup — preposition → case
        </label>
        <div className="relative mt-2">
          <svg
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-faint"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            id="prep-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type в, из, s, or 'without'…"
            autoComplete="off"
            className="w-full rounded-xl border border-rule bg-raised py-3 pr-4 pl-10 font-serif text-lg text-ink placeholder:text-faint focus:border-accent focus:outline-none"
          />
        </div>

        {query && (
          <div className="mt-4 animate-fade">
            {results.length === 0 ? (
              <p className="font-serif text-muted">
                No preposition matches “{query}”.
              </p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {results.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-rule bg-raised p-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-2xl text-ink" lang="ru">
                          {p.ru}
                        </span>
                        <SpeakButton text={p.ru} label={p.ru} />
                        <span className="font-sans text-sm text-faint italic">
                          {transliterate(p.ru)}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1">
                        {p.uses.map((u) => (
                          <li key={u.case} className="font-serif text-sm text-muted">
                            <span
                              className={`font-sans text-xs font-semibold tracking-wide uppercase ${CASE_ACCENT[u.case]}`}
                            >
                              {CASES.find((c) => c.id === u.case)!.nameEn}
                            </span>{' '}
                            — {u.gloss}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      {p.uses.map((u) => (
                        <Badge key={u.case} tone="neutral">
                          {CASES.find((c) => c.id === u.case)!.abbr}
                        </Badge>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Grouped by case */}
      <section className="space-y-6">
        {governingCases.map((c) => {
          const preps = prepositionsForCase(c.id);
          return (
            <div
              key={c.id}
              className="rounded-2xl border border-rule bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
                <h2 className="font-display text-2xl font-bold">
                  {c.nameEn}{' '}
                  <span
                    className="font-serif text-base font-normal text-muted"
                    lang="ru"
                  >
                    · {c.nameRu}
                  </span>
                </h2>
                <span className="font-serif text-sm text-muted" lang="ru">
                  {c.questions.singular.masculine.noun}
                </span>
              </div>
              <p className="mt-3 font-serif text-sm text-muted">{c.usage}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {preps.map(({ preposition, gloss }) => (
                  <PrepositionChip
                    key={preposition.id}
                    ru={preposition.ru}
                    gloss={gloss}
                    audio
                  />
                ))}
              </div>
            </div>
          );
        })}

        {/* Nominative note */}
        <div className="rounded-2xl border border-dashed border-rule bg-raised/50 p-5 sm:p-6">
          <h2 className="font-display text-2xl font-bold text-muted">
            Nominative{' '}
            <span className="font-serif text-base font-normal" lang="ru">
              · Именительный
            </span>
          </h2>
          <p className="mt-2 font-serif text-muted">
            The nominative is the case of the <strong>subject</strong> — it never
            follows a preposition. It's the form you find in a dictionary.
          </p>
        </div>
      </section>
    </div>
  );
}
