import type { ReactNode } from 'react';
import type { Animacy, Gender } from '../data/grammar';

type Tone = 'neutral' | 'accent' | 'masc' | 'fem' | 'neut';

const TONE_CLASS: Record<Tone, string> = {
  neutral: 'bg-raised text-muted border-rule',
  accent: 'bg-accent-soft text-accent-ink border-transparent',
  masc: 'bg-masc-soft text-masc border-transparent',
  fem: 'bg-fem-soft text-fem border-transparent',
  neut: 'bg-neut-soft text-neut border-transparent',
};

export function Badge({
  children,
  tone = 'neutral',
  title,
}: {
  children: ReactNode;
  tone?: Tone;
  title?: string;
}) {
  return (
    <span
      title={title}
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-sans text-[0.7rem] font-medium tracking-wide uppercase ${TONE_CLASS[tone]}`}
    >
      {children}
    </span>
  );
}

const GENDER_TONE: Record<Gender, Tone> = {
  masculine: 'masc',
  feminine: 'fem',
  neuter: 'neut',
};

const GENDER_LABEL: Record<Gender, string> = {
  masculine: 'Masculine',
  feminine: 'Feminine',
  neuter: 'Neuter',
};

export function GenderBadge({ gender }: { gender: Gender }) {
  return <Badge tone={GENDER_TONE[gender]}>{GENDER_LABEL[gender]}</Badge>;
}

export function AnimacyBadge({ animacy }: { animacy: Animacy }) {
  return (
    <Badge tone="neutral" title="Grammatical animacy affects the accusative case">
      {animacy}
    </Badge>
  );
}

export const genderTone = (gender: Gender): Tone => GENDER_TONE[gender];
