import { useEffect, useState } from 'react';
import {
  ADJECTIVES,
  CASES,
  GENDERS,
  GENDER_LABEL,
  LEXEME_BY_ID,
  NOUNS,
  type AdjectiveLexeme,
  type Gender,
  type Lexeme,
  type NounLexeme,
} from '../data/grammar';
import type { Route } from '../lib/useHashRoute';
import { WordForm } from '../components/WordForm';
import { SpeakButton } from '../components/SpeakButton';
import { Badge, GenderBadge } from '../components/Badge';
import { transliterate } from '../lib/translit';
import { useSettings } from '../lib/settings';

const GENDER_TEXT: Record<Gender, string> = {
  masculine: 'text-masc',
  feminine: 'text-fem',
  neuter: 'text-neut',
};

interface Group {
  label: string;
  items: Lexeme[];
}

const GROUPS: Group[] = [
  { label: 'Adjectives', items: ADJECTIVES },
  { label: 'Masculine nouns', items: NOUNS.filter((n) => n.gender === 'masculine') },
  { label: 'Feminine nouns', items: NOUNS.filter((n) => n.gender === 'feminine') },
  { label: 'Neuter nouns', items: NOUNS.filter((n) => n.gender === 'neuter') },
];

function NoteTag({ note }: { note?: string }) {
  if (!note) return null;
  return (
    <span className="mt-1 inline-block rounded bg-raised px-1.5 py-0.5 font-sans text-[0.65rem] tracking-wide text-muted">
      {note}
    </span>
  );
}

function NounParadigm({ lexeme }: { lexeme: NounLexeme }) {
  return (
    <div className="thin-scroll overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="w-32 border-b border-rule px-3 py-2 text-left font-sans text-xs tracking-widest text-faint uppercase">
              Case
            </th>
            <th className="border-b border-rule px-3 py-2 text-left font-display text-lg font-bold">
              Singular
            </th>
            <th className="border-b border-rule px-3 py-2 text-left font-display text-lg font-bold">
              Plural
            </th>
          </tr>
        </thead>
        <tbody>
          {CASES.map((c) => (
            <tr key={c.id} className="align-top transition-colors hover:bg-raised">
              <th className="border-b border-rule px-3 py-3 text-left">
                <span className="font-display text-base font-bold">
                  {c.nameEn}
                </span>
                <span className="block font-serif text-xs text-muted" lang="ru">
                  {c.nameRu}
                </span>
              </th>
              <td className="border-b border-rule px-3 py-3">
                <WordForm word={lexeme.forms.singular[c.id]} size="md" translit />
                <NoteTag note={lexeme.forms.singular[c.id].note} />
              </td>
              <td className="border-b border-rule px-3 py-3">
                <WordForm word={lexeme.forms.plural[c.id]} size="md" translit />
                <NoteTag note={lexeme.forms.plural[c.id].note} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AdjectiveParadigm({ lexeme }: { lexeme: AdjectiveLexeme }) {
  return (
    <div className="thin-scroll overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="w-32 border-b border-rule px-3 py-2 text-left font-sans text-xs tracking-widest text-faint uppercase">
              Case
            </th>
            {GENDERS.map((g) => (
              <th
                key={g}
                className={`border-b border-rule px-3 py-2 text-left font-display text-base font-bold ${GENDER_TEXT[g]}`}
              >
                {GENDER_LABEL[g]}
                <span className="block font-sans text-[0.65rem] font-normal tracking-wide text-faint uppercase">
                  singular
                </span>
              </th>
            ))}
            <th className="border-b border-rule px-3 py-2 text-left font-display text-base font-bold">
              Plural
              <span className="block font-sans text-[0.65rem] font-normal tracking-wide text-faint uppercase">
                all genders
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {CASES.map((c) => (
            <tr key={c.id} className="align-top transition-colors hover:bg-raised">
              <th className="border-b border-rule px-3 py-3 text-left">
                <span className="font-display text-base font-bold">
                  {c.nameEn}
                </span>
                <span className="block font-serif text-xs text-muted" lang="ru">
                  {c.nameRu}
                </span>
              </th>
              {GENDERS.map((g) => (
                <td key={g} className="border-b border-rule px-3 py-3">
                  <WordForm word={lexeme.forms.singular[g][c.id]} size="sm" translit />
                  <NoteTag note={lexeme.forms.singular[g][c.id].note} />
                </td>
              ))}
              <td className="border-b border-rule px-3 py-3">
                <WordForm word={lexeme.forms.plural[c.id]} size="sm" translit />
                <NoteTag note={lexeme.forms.plural[c.id].note} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ExplorerPage({ route }: { route: Route }) {
  const { translit } = useSettings();
  const initial = route.params.get('word');
  const [selectedId, setSelectedId] = useState<string>(
    initial && LEXEME_BY_ID[initial] ? initial : ADJECTIVES[0].id,
  );

  useEffect(() => {
    const w = route.params.get('word');
    if (w && LEXEME_BY_ID[w]) setSelectedId(w);
  }, [route.params]);

  const lexeme = LEXEME_BY_ID[selectedId];

  return (
    <div className="space-y-8">
      <header className="animate-rise">
        <p className="font-sans text-xs font-semibold tracking-[0.22em] text-accent uppercase">
          Declension Explorer
        </p>
        <h1 className="mt-3 font-display text-3xl font-black sm:text-4xl">
          Full paradigms, word by word
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-muted">
          Every one of the twelve example words, declined through all six cases
          in both numbers. Each form is split into stem and{' '}
          <span className="font-bold text-accent">ending</span>, with audio and
          transliteration.
        </p>
      </header>

      {/* Word picker */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GROUPS.map((group) => (
          <div key={group.label}>
            <h2 className="mb-2 font-sans text-xs font-semibold tracking-widest text-faint uppercase">
              {group.label}
            </h2>
            <div className="flex flex-col gap-1.5">
              {group.items.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={active}
                    className={`flex items-baseline justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-all ${
                      active
                        ? 'border-accent bg-accent-soft'
                        : 'border-rule bg-surface hover:border-accent/50'
                    }`}
                  >
                    <span
                      className={`font-serif text-base ${active ? 'font-bold text-accent-ink' : 'text-ink'}`}
                      lang="ru"
                    >
                      {item.lemma}
                    </span>
                    <span className="font-sans text-xs text-muted">
                      {item.gloss}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Selected lexeme */}
      <section className="animate-fade rounded-2xl border border-rule bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-display text-4xl font-black sm:text-5xl" lang="ru">
                {lexeme.lemma}
              </h2>
              <SpeakButton text={lexeme.lemma} label={lexeme.lemma} />
            </div>
            <p className="mt-1 font-serif text-lg text-muted">
              “{lexeme.gloss}”
              {translit && (
                <span className="ml-2 font-sans text-sm text-faint italic">
                  {transliterate(lexeme.lemma)}
                </span>
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">
              {lexeme.pos === 'adjective' ? 'Adjective' : 'Noun'}
            </Badge>
            {lexeme.pos === 'noun' && <GenderBadge gender={lexeme.gender} />}
            {lexeme.pos === 'noun' && (
              <Badge tone="neutral" title="Animacy governs the accusative case">
                {lexeme.animacy}
              </Badge>
            )}
            <Badge tone="neutral">{lexeme.patternLabel}</Badge>
          </div>
        </div>

        {lexeme.pos === 'noun' && (
          <div className="mt-4 mb-5 rounded-lg border border-rule bg-raised px-4 py-3 font-serif text-sm text-muted">
            {lexeme.animacy === 'animate' ? (
              <>
                <strong className="text-ink">Animate:</strong> the accusative
                copies the <em>genitive</em> (see the highlighted rows).
              </>
            ) : (
              <>
                <strong className="text-ink">Inanimate:</strong> the accusative
                copies the <em>nominative</em> (see the highlighted rows).
              </>
            )}
          </div>
        )}

        <div className="mt-5">
          {lexeme.pos === 'noun' ? (
            <NounParadigm lexeme={lexeme} />
          ) : (
            <AdjectiveParadigm lexeme={lexeme} />
          )}
        </div>
      </section>
    </div>
  );
}
