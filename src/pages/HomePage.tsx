import { CASES, GENDERS, prepositionsForCase, type CaseId } from '../data/grammar';
import type { RouteId } from '../lib/useHashRoute';

const CASE_QUESTIONS: Record<CaseId, string> = {
  nom: 'Кто? Что?',
  gen: 'Кого? Чего?',
  dat: 'Кому? Чему?',
  acc: 'Кого? Что?',
  inst: 'С кем? С чем?',
  prep: 'О ком? О чём?',
};

export function HomePage({
  onNavigate,
}: {
  onNavigate: (id: RouteId, params?: Record<string, string>) => void;
}) {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="animate-rise">
        <p className="font-sans text-xs font-semibold tracking-[0.25em] text-accent uppercase">
          Adjectives &amp; Nouns · Singular &amp; Plural
        </p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] font-black sm:text-6xl">
          The Russian case system,
          <span className="text-accent"> made legible.</span>
        </h1>
        <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-muted">
          Russian marks a word's role in a sentence by changing its{' '}
          <em>ending</em>. Six cases, three genders, singular and plural — every
          ending, every paradigm, and every governing preposition, drawn
          faithfully from one reference chart and turned into something you can
          explore, hear, and drill.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('tables')}
            className="rounded-full bg-accent px-6 py-3 font-sans text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Explore the tables
          </button>
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="rounded-full border border-rule px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Start practising
          </button>
        </div>
      </section>

      {/* Six case cards */}
      <section>
        <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-rule pb-3">
          <h2 className="font-display text-2xl font-bold">The six cases</h2>
          <span className="font-sans text-xs tracking-wide text-faint uppercase">
            Tap a card to open its table
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CASES.map((c, i) => {
            const prepCount = prepositionsForCase(c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onNavigate('tables', { case: c.id })}
                style={{ animationDelay: `${i * 45}ms` }}
                className="animate-rise group flex flex-col rounded-xl border border-rule bg-surface p-5 text-left transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-xs font-semibold tracking-widest text-faint uppercase">
                    {c.abbr}
                  </span>
                  <span className="font-serif text-sm text-muted" lang="ru">
                    {c.nameRu}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold group-hover:text-accent">
                  {c.nameEn}
                </h3>
                <p className="mt-2 flex-1 font-serif text-sm leading-relaxed text-muted">
                  {c.usage}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-rule pt-3">
                  <span className="font-serif text-sm text-ink" lang="ru">
                    {CASE_QUESTIONS[c.id]}
                  </span>
                  <span className="font-sans text-xs text-faint">
                    {prepCount === 0
                      ? 'no prepositions'
                      : `${prepCount} preposition${prepCount === 1 ? '' : 's'}`}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Animacy note */}
      <section className="animate-rise rounded-xl border border-accent/30 bg-accent-soft/50 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent font-display text-lg font-bold text-white"
          >
            !
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-accent-ink">
              The accusative animacy rule
            </h2>
            <p className="mt-2 max-w-3xl font-serif leading-relaxed text-ink">
              The accusative case has no endings of its own for masculine and
              plural forms. Instead it <strong>borrows</strong>: for{' '}
              <strong>animate</strong> nouns (people, animals) it copies the{' '}
              <em>Genitive</em>; for <strong>inanimate</strong> nouns (things,
              places) it copies the <em>Nominative</em>. Feminine singular nouns
              are the exception — they take their own ending (-у / -ю / -ь).
            </p>
            <button
              type="button"
              onClick={() => onNavigate('tables', { case: 'acc' })}
              className="mt-4 font-sans text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              See it in the accusative row →
            </button>
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section>
        <h2 className="mb-6 border-b border-rule pb-3 font-display text-2xl font-bold">
          What's inside
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              id: 'tables' as RouteId,
              title: 'Reference Tables',
              body: 'Both PDF pages, faithfully reproduced: the full case × gender × part-of-speech matrix with endings highlighted, example words, and preposition annotations.',
            },
            {
              id: 'explorer' as RouteId,
              title: 'Declension Explorer',
              body: 'Full paradigms for all 12 example words — every case in singular and plural, split stem·ending, with audio and transliteration.',
            },
            {
              id: 'prepositions' as RouteId,
              title: 'Prepositions',
              body: 'Every governing preposition grouped by its case, with English glosses — plus a reverse lookup from preposition to case.',
            },
            {
              id: 'practice' as RouteId,
              title: 'Practice',
              body: 'A scored quiz built from the dataset: pick the correct form from real paradigm distractors. Streaks and per-case accuracy are saved.',
            },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="group rounded-xl border border-rule bg-surface p-6 text-left transition-all hover:border-accent hover:shadow-md"
            >
              <h3 className="font-display text-xl font-bold group-hover:text-accent">
                {item.title}
              </h3>
              <p className="mt-2 font-serif text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </button>
          ))}
        </div>
      </section>

      <p className="text-center font-sans text-xs tracking-wide text-faint">
        {GENDERS.length} genders · {CASES.length} cases · 12 example words · one
        source document
      </p>
    </div>
  );
}
