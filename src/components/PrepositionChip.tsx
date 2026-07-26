import { SpeakButton } from './SpeakButton';
import { transliterate } from '../lib/translit';
import { useSettings } from '../lib/settings';

/** A preposition chip: Russian word, optional gloss, optional audio/translit. */
export function PrepositionChip({
  ru,
  gloss,
  audio = false,
  size = 'md',
}: {
  ru: string;
  gloss?: string;
  audio?: boolean;
  size?: 'sm' | 'md';
}) {
  const { translit } = useSettings();
  const text = size === 'sm' ? 'text-sm' : 'text-base';
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-raised px-3 py-1 align-middle"
      title={gloss}
    >
      <span className={`font-serif ${text} text-ink`} lang="ru">
        {ru}
      </span>
      {translit && (
        <span className="font-sans text-xs text-faint italic">
          {transliterate(ru)}
        </span>
      )}
      {gloss && (
        <span className="font-sans text-xs text-muted">— {gloss}</span>
      )}
      {audio && <SpeakButton text={ru} label={ru} size="sm" />}
    </span>
  );
}
