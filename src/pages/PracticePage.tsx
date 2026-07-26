import { useState } from 'react';
import {
  CASES,
  CASE_BY_ID,
  ENDINGS,
  GENDER_LABEL,
  type CaseId,
  type Gender,
  type GrammaticalNumber,
  type PartOfSpeech,
  type WordForm as WordFormData,
} from '../data/grammar';
import {
  answersMatch,
  buildRound,
  DEFAULT_FILTERS,
  nominativeOf,
  slotLabel,
  type QuizFilters,
  type QuizQuestion,
} from '../lib/quiz';
import { useLocalStorage } from '../lib/useLocalStorage';
import { WordForm } from '../components/WordForm';
import { SpeakButton } from '../components/SpeakButton';
import { Segmented } from '../components/Segmented';
import { Badge } from '../components/Badge';

type Phase = 'idle' | 'active' | 'done';
type QuizMode = 'choice' | 'type';

const ROUND_LENGTH = 10;

interface CaseStat {
  answered: number;
  correct: number;
}
interface Stats {
  answered: number;
  correct: number;
  bestStreak: number;
  perCase: Record<CaseId, CaseStat>;
}

function emptyStats(): Stats {
  const perCase = Object.fromEntries(
    CASES.map((c) => [c.id, { answered: 0, correct: 0 }]),
  ) as Record<CaseId, CaseStat>;
  return { answered: 0, correct: 0, bestStreak: 0, perCase };
}

/** A short plain-English rule for a case/gender/pos/number slot. */
function ruleFor(
  number: GrammaticalNumber,
  caseId: CaseId,
  gender: Gender,
  pos: PartOfSpeech,
): string {
  const cell = ENDINGS[number][caseId][gender][pos];
  const caseName = CASE_BY_ID[caseId].nameEn;
  if (cell.special === 'acc-animacy') {
    return `Accusative ${number}: animate nouns copy the Genitive, inanimate copy the Nominative.`;
  }
  if (cell.special === 'acc-nom') {
    return `Accusative ${number}: neuter forms copy the Nominative.`;
  }
  const posLabel = pos === 'adjective' ? 'adjectives' : 'nouns';
  return `${caseName} ${number}, ${GENDER_LABEL[gender].toLowerCase()} ${posLabel}: ${cell.pattern}`;
}

function toggleIn<T>(arr: T[], value: T, all: T[]): T[] {
  const next = arr.includes(value)
    ? arr.filter((x) => x !== value)
    : [...arr, value];
  return next.length === 0 ? all : next; // never allow an empty filter
}

export function PracticePage() {
  const [stats, setStats] = useLocalStorage<Stats>('quiz-stats', emptyStats());
  const [filters, setFilters] = useState<QuizFilters>(DEFAULT_FILTERS);
  const [mode, setMode] = useState<QuizMode>('choice');

  const [phase, setPhase] = useState<Phase>('idle');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<WordFormData | null>(null);
  const [typed, setTyped] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [roundCorrect, setRoundCorrect] = useState(0);
  const [roundLog, setRoundLog] = useState<{ caseId: CaseId; correct: boolean }[]>(
    [],
  );

  const q = questions[index];

  const accuracy =
    stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

  function startRound() {
    setQuestions(buildRound(filters, ROUND_LENGTH));
    setIndex(0);
    setSelected(null);
    setTyped('');
    setRevealed(false);
    setRoundCorrect(0);
    setRoundLog([]);
    setPhase('active');
  }

  function recordAnswer(correct: boolean) {
    setStats((prev) => {
      const pc = prev.perCase[q.caseId] ?? { answered: 0, correct: 0 };
      const nextStreak = correct ? streak + 1 : 0;
      return {
        answered: prev.answered + 1,
        correct: prev.correct + (correct ? 1 : 0),
        bestStreak: Math.max(prev.bestStreak, nextStreak),
        perCase: {
          ...prev.perCase,
          [q.caseId]: {
            answered: pc.answered + 1,
            correct: pc.correct + (correct ? 1 : 0),
          },
        },
      };
    });
    setStreak((s) => (correct ? s + 1 : 0));
    setRoundCorrect((n) => n + (correct ? 1 : 0));
    setRoundLog((log) => [...log, { caseId: q.caseId, correct }]);
  }

  function submitChoice(option: WordFormData) {
    if (revealed) return;
    setSelected(option);
    setRevealed(true);
    recordAnswer(option.form === q.correct.form);
  }

  function submitTyped() {
    if (revealed || typed.trim() === '') return;
    setRevealed(true);
    recordAnswer(answersMatch(typed, q.correct.form));
  }

  function next() {
    if (index + 1 >= questions.length) {
      setPhase('done');
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setTyped('');
    setRevealed(false);
  }

  const isCorrect =
    revealed &&
    (mode === 'choice'
      ? selected?.form === q?.correct.form
      : answersMatch(typed, q?.correct.form ?? ''));

  // ── Idle / setup screen ────────────────────────────────────────────────────
  if (phase === 'idle') {
    return (
      <div className="space-y-8">
        <header className="animate-rise">
          <p className="font-sans text-xs font-semibold tracking-[0.22em] text-accent uppercase">
            Practice
          </p>
          <h1 className="mt-3 font-display text-3xl font-black sm:text-4xl">
            Drill the endings
          </h1>
          <p className="mt-3 max-w-2xl font-serif text-muted">
            You're given a word and a target case; choose (or type) the correct
            form. Every wrong option is a real form from the same paradigm, so
            guessing is genuinely hard. Your score, best streak, and per-case
            accuracy are saved on this device.
          </p>
        </header>

        {/* Lifetime stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Answered', value: stats.answered },
            { label: 'Accuracy', value: `${accuracy}%` },
            { label: 'Best streak', value: stats.bestStreak },
            {
              label: 'Words known',
              value: `${filters.pos.length === 2 ? 12 : filters.pos.includes('adjective') ? 3 : 9}`,
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-rule bg-surface p-4 text-center"
            >
              <div className="font-display text-3xl font-black text-accent">
                {s.value}
              </div>
              <div className="mt-1 font-sans text-xs tracking-wide text-faint uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Setup */}
        <div className="space-y-5 rounded-2xl border border-rule bg-surface p-5 sm:p-6">
          <div>
            <h2 className="font-sans text-xs font-semibold tracking-widest text-faint uppercase">
              Answer mode
            </h2>
            <div className="mt-2">
              <Segmented
                ariaLabel="Answer mode"
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'choice', label: 'Multiple choice' },
                  { value: 'type', label: 'Type the answer' },
                ]}
              />
            </div>
          </div>

          <FilterRow
            label="Part of speech"
            options={[
              { value: 'adjective', label: 'Adjectives' },
              { value: 'noun', label: 'Nouns' },
            ]}
            selected={filters.pos}
            onToggle={(v) =>
              setFilters((f) => ({
                ...f,
                pos: toggleIn(f.pos, v, ['adjective', 'noun']),
              }))
            }
          />
          <FilterRow
            label="Gender"
            options={[
              { value: 'masculine', label: 'Masculine' },
              { value: 'feminine', label: 'Feminine' },
              { value: 'neuter', label: 'Neuter' },
            ]}
            selected={filters.genders}
            onToggle={(v) =>
              setFilters((f) => ({
                ...f,
                genders: toggleIn(f.genders, v, [
                  'masculine',
                  'feminine',
                  'neuter',
                ]),
              }))
            }
          />
          <FilterRow
            label="Number"
            options={[
              { value: 'singular', label: 'Singular' },
              { value: 'plural', label: 'Plural' },
            ]}
            selected={filters.numbers}
            onToggle={(v) =>
              setFilters((f) => ({
                ...f,
                numbers: toggleIn(f.numbers, v, ['singular', 'plural']),
              }))
            }
          />
          <FilterRow
            label="Cases"
            options={CASES.filter((c) => c.id !== 'nom').map((c) => ({
              value: c.id,
              label: c.nameEn,
            }))}
            selected={filters.cases}
            onToggle={(v) =>
              setFilters((f) => ({
                ...f,
                cases: toggleIn(
                  f.cases,
                  v,
                  CASES.filter((c) => c.id !== 'nom').map((c) => c.id),
                ),
              }))
            }
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={startRound}
            className="rounded-full bg-accent px-8 py-3.5 font-sans text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Start a round of {ROUND_LENGTH}
          </button>
          {stats.answered > 0 && (
            <button
              type="button"
              onClick={() => {
                if (
                  window.confirm('Reset all saved practice statistics?')
                ) {
                  setStats(emptyStats());
                  setStreak(0);
                }
              }}
              className="font-sans text-sm text-muted underline-offset-4 hover:text-accent hover:underline"
            >
              Reset saved stats
            </button>
          )}
        </div>

        {stats.answered > 0 && <PerCaseBreakdown stats={stats} />}
      </div>
    );
  }

  // ── Summary screen ─────────────────────────────────────────────────────────
  if (phase === 'done') {
    const pct = Math.round((roundCorrect / questions.length) * 100);
    const message =
      pct === 100
        ? 'Flawless — безупречно!'
        : pct >= 80
          ? 'Excellent work.'
          : pct >= 50
            ? 'Solid — keep going.'
            : 'Keep practising — it clicks with repetition.';
    return (
      <div className="mx-auto max-w-2xl space-y-8 text-center">
        <header className="animate-rise">
          <p className="font-sans text-xs font-semibold tracking-[0.22em] text-accent uppercase">
            Round complete
          </p>
          <div className="mt-4 font-display text-7xl font-black text-accent">
            {roundCorrect}
            <span className="text-3xl text-muted">/{questions.length}</span>
          </div>
          <p className="mt-3 font-display text-2xl font-bold">{message}</p>
          <p className="mt-1 font-serif text-muted">{pct}% this round</p>
        </header>

        <div className="flex flex-wrap justify-center gap-2">
          {roundLog.map((r, i) => (
            <span
              key={i}
              title={CASE_BY_ID[r.caseId].nameEn}
              className={`flex h-9 w-9 items-center justify-center rounded-lg font-sans text-xs font-bold ${
                r.correct
                  ? 'bg-accent-soft text-accent-ink'
                  : 'border border-rule bg-raised text-faint'
              }`}
            >
              {CASE_BY_ID[r.caseId].abbr}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={startRound}
            className="rounded-full bg-accent px-8 py-3.5 font-sans text-base font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Play again
          </button>
          <button
            type="button"
            onClick={() => setPhase('idle')}
            className="rounded-full border border-rule px-8 py-3.5 font-sans text-base font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Change settings
          </button>
        </div>

        <PerCaseBreakdown stats={stats} />
      </div>
    );
  }

  // ── Active question ─────────────────────────────────────────────────────────
  const baseWord = nominativeOf(q.lexeme, q.number, q.gender);
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      {/* Progress + streak */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-rule">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${(index / questions.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="ml-4 flex items-center gap-3 font-sans text-sm">
          <span className="text-muted">
            {index + 1} / {questions.length}
          </span>
          <span
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold ${
              streak >= 3
                ? 'bg-accent-soft text-accent-ink'
                : 'text-faint'
            }`}
            title="Current streak"
          >
            🔥 {streak}
          </span>
        </div>
      </div>

      {/* Prompt */}
      <div className="rounded-2xl border border-rule bg-surface p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent">{slotLabel(q.caseId, q.number)}</Badge>
          {q.lexeme.pos === 'adjective' ? (
            <Badge tone="neutral">{GENDER_LABEL[q.gender]} · adjective</Badge>
          ) : (
            <Badge tone="neutral">{q.lexeme.animacy} noun</Badge>
          )}
        </div>

        <p className="mt-5 font-serif text-muted">
          Put this word into the{' '}
          <strong className="text-ink">
            {CASE_BY_ID[q.caseId].nameEn.toLowerCase()} {q.number}
          </strong>
          {q.preposition && (
            <>
              {' '}
              (as in{' '}
              <span className="font-bold text-accent" lang="ru">
                {q.preposition} …
              </span>
              )
            </>
          )}
          :
        </p>

        <div className="mt-2 flex items-center gap-3">
          <span className="font-display text-4xl font-black sm:text-5xl" lang="ru">
            {baseWord.form}
          </span>
          <SpeakButton text={baseWord.form} label={baseWord.form} />
        </div>
        <p className="mt-1 font-serif text-muted">“{q.lexeme.gloss}”</p>
      </div>

      {/* Answer area */}
      {mode === 'choice' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {q.options.map((opt, i) => {
            const isThis = selected?.form === opt.form;
            const isRight = opt.form === q.correct.form;
            let cls =
              'border-rule bg-surface hover:border-accent hover:bg-raised';
            if (revealed && isRight)
              cls = 'border-accent bg-accent-soft ring-1 ring-accent';
            else if (revealed && isThis && !isRight)
              cls = 'border-rule bg-raised opacity-60 line-through';
            else if (revealed) cls = 'border-rule bg-surface opacity-60';
            return (
              <button
                key={`${opt.form}-${i}`}
                type="button"
                disabled={revealed}
                onClick={() => submitChoice(opt)}
                className={`flex items-center justify-between rounded-xl border px-5 py-4 text-left transition-all ${cls}`}
              >
                <span className="font-serif text-2xl" lang="ru">
                  {opt.form}
                </span>
                {revealed && isRight && (
                  <span className="font-sans text-sm font-bold text-accent">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitTyped();
          }}
          className="space-y-3"
        >
          <input
            type="text"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            disabled={revealed}
            autoFocus
            lang="ru"
            placeholder="Type the form in Cyrillic…"
            className={`w-full rounded-xl border-2 bg-surface px-5 py-4 text-center font-serif text-3xl text-ink placeholder:text-base placeholder:text-faint focus:outline-none ${
              revealed
                ? isCorrect
                  ? 'border-accent'
                  : 'border-rule'
                : 'border-rule focus:border-accent'
            }`}
          />
          {!revealed && (
            <button
              type="submit"
              disabled={typed.trim() === ''}
              className="w-full rounded-xl bg-accent py-3.5 font-sans font-semibold text-white transition-opacity disabled:opacity-40"
            >
              Check answer
            </button>
          )}
        </form>
      )}

      {/* Feedback */}
      {revealed && (
        <div
          className={`animate-fade rounded-2xl border p-5 ${
            isCorrect
              ? 'border-accent/40 bg-accent-soft/50'
              : 'border-rule bg-raised'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-xl font-bold">
              {isCorrect ? 'Correct' : 'Not quite'}
            </p>
            <span className="flex items-center gap-2 font-serif text-2xl" lang="ru">
              <WordForm word={q.correct} size="md" audio />
            </span>
          </div>
          <p className="mt-3 font-serif text-sm text-muted">
            {ruleFor(q.number, q.caseId, q.gender, q.lexeme.pos)}
          </p>
          {q.correct.note && (
            <p className="mt-1 font-sans text-xs text-faint">
              This form: {q.correct.note}.
            </p>
          )}
          <button
            type="button"
            onClick={next}
            autoFocus
            className="mt-4 w-full rounded-xl bg-ink py-3.5 font-sans font-semibold text-paper transition-transform hover:-translate-y-0.5"
          >
            {index + 1 >= questions.length ? 'See results' : 'Next question'}
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={() => setPhase('idle')}
        className="mx-auto block font-sans text-xs text-faint underline-offset-4 hover:text-accent hover:underline"
      >
        End round
      </button>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function FilterRow<T extends string>({
  label,
  options,
  selected,
  onToggle,
}: {
  label: string;
  options: { value: T; label: string }[];
  selected: T[];
  onToggle: (value: T) => void;
}) {
  return (
    <div>
      <h2 className="font-sans text-xs font-semibold tracking-widest text-faint uppercase">
        {label}
      </h2>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = selected.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onToggle(opt.value)}
              aria-pressed={active}
              className={`rounded-full border px-3.5 py-1.5 font-sans text-sm font-medium transition-colors ${
                active
                  ? 'border-accent bg-accent-soft text-accent-ink'
                  : 'border-rule text-muted hover:text-ink'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PerCaseBreakdown({ stats }: { stats: Stats }) {
  const rows = CASES.filter((c) => stats.perCase[c.id]?.answered > 0);
  if (rows.length === 0) return null;
  return (
    <div className="rounded-2xl border border-rule bg-surface p-5 text-left sm:p-6">
      <h2 className="mb-4 font-sans text-xs font-semibold tracking-widest text-faint uppercase">
        Per-case accuracy (all time)
      </h2>
      <ul className="space-y-3">
        {rows.map((c) => {
          const s = stats.perCase[c.id];
          const pct = Math.round((s.correct / s.answered) * 100);
          return (
            <li key={c.id} className="flex items-center gap-3">
              <span className="w-28 shrink-0 font-serif text-sm">
                {c.nameEn}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-rule">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-16 shrink-0 text-right font-sans text-xs text-muted">
                {pct}% ({s.correct}/{s.answered})
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
