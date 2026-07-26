import type { WordForm as WordFormData } from '../data/grammar';
import { transliterate } from '../lib/translit';
import { useSettings } from '../lib/settings';
import { SpeakButton } from './SpeakButton';

interface Split {
  stem: string;
  ending: string;
  zero: boolean;
}

/** Split a form into stem + highlighted ending. */
export function splitForm(word: WordFormData): Split {
  if (word.ending === '∅' || word.ending === '') {
    return { stem: word.form, ending: '', zero: true };
  }
  if (word.form.endsWith(word.ending)) {
    return {
      stem: word.form.slice(0, word.form.length - word.ending.length),
      ending: word.ending,
      zero: false,
    };
  }
  // Fallback: no clean split — show the whole word as stem.
  return { stem: word.form, ending: '', zero: false };
}

/**
 * Renders a single inflected word with its ending highlighted in the accent
 * colour, optional transliteration, and an optional speak button.
 */
export function WordForm({
  word,
  size = 'md',
  audio = true,
  translit,
  className = '',
  highlight = true,
}: {
  word: WordFormData;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  audio?: boolean;
  /** Override the global transliteration setting. */
  translit?: boolean;
  className?: string;
  highlight?: boolean;
}) {
  const settings = useSettings();
  const showTranslit = translit ?? settings.translit;
  const { stem, ending, zero } = splitForm(word);

  const sizeClass = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl sm:text-4xl',
  }[size];

  return (
    <span className={`inline-flex flex-wrap items-baseline gap-x-1.5 ${className}`}>
      <span className={`font-serif leading-tight ${sizeClass}`} lang="ru">
        <span>{stem}</span>
        {highlight && ending && (
          <span className="font-bold text-accent">{ending}</span>
        )}
        {!highlight && ending && <span>{ending}</span>}
        {zero && (
          <sup
            className="ml-0.5 align-super font-sans text-[0.6em] text-accent"
            title="zero ending"
          >
            ∅
          </sup>
        )}
      </span>
      {showTranslit && (
        <span className="font-sans text-sm text-faint italic">
          {transliterate(word.form)}
        </span>
      )}
      {audio && (
        <SpeakButton
          text={word.form}
          label={word.form}
          size={size === 'sm' ? 'sm' : 'md'}
        />
      )}
    </span>
  );
}
