import { useState } from 'react';
import { isSpeechSupported, speak } from '../lib/speech';

/** A small speaker icon button that pronounces a Russian word (ru-RU). */
export function SpeakButton({
  text,
  label,
  size = 'md',
}: {
  text: string;
  label?: string;
  size?: 'sm' | 'md';
}) {
  const [active, setActive] = useState(false);
  const supported = isSpeechSupported();
  const dim = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  const box = size === 'sm' ? 'h-6 w-6' : 'h-7 w-7';

  if (!supported) return null;

  return (
    <button
      type="button"
      aria-label={label ? `Listen to ${label}` : `Listen to ${text}`}
      title="Listen (ru-RU)"
      onClick={() => {
        const ok = speak(text);
        if (ok) {
          setActive(true);
          window.setTimeout(() => setActive(false), 600);
        }
      }}
      className={`inline-flex ${box} shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent-ink ${
        active ? 'bg-accent-soft text-accent-ink' : ''
      }`}
    >
      <svg
        className={dim}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M19 5a9 9 0 0 1 0 14" />
      </svg>
    </button>
  );
}
