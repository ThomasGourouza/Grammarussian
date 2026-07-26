import { useSettings } from '../lib/settings';

/** Global toggle for showing Latin transliteration under Cyrillic forms. */
export function TranslitToggle() {
  const { translit, toggleTranslit } = useSettings();
  return (
    <button
      type="button"
      onClick={toggleTranslit}
      role="switch"
      aria-checked={translit}
      aria-label="Toggle Latin transliteration"
      title="Show Latin transliteration"
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-sans text-xs font-medium tracking-wide transition-colors ${
        translit
          ? 'border-accent bg-accent-soft text-accent-ink'
          : 'border-rule text-muted hover:text-ink'
      }`}
    >
      <span
        className={`relative inline-block h-4 w-7 rounded-full transition-colors ${
          translit ? 'bg-accent' : 'bg-rule'
        }`}
      >
        <span
          className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${
            translit ? 'left-3.5' : 'left-0.5'
          }`}
        />
      </span>
      <span className="hidden sm:inline">Latin</span>
      <span aria-hidden="true" className="tracking-tight">
        áᴀ
      </span>
    </button>
  );
}
