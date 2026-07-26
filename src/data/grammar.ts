// ─────────────────────────────────────────────────────────────────────────────
// Grammarussian — the single source of truth.
//
// Every value in this file was transcribed verbatim from
//   documents/RUSSIAN_CASE_ENDINGS_Adjectives_and_Nouns.pdf
// (page 1 = Singular, page 2 = Plural). The Reference Tables, Declension
// Explorer, Prepositions page, and Practice quiz all read from here, so nothing
// can drift from the source document.
// ─────────────────────────────────────────────────────────────────────────────

export type Gender = 'masculine' | 'feminine' | 'neuter';
export type PartOfSpeech = 'adjective' | 'noun';
export type GrammaticalNumber = 'singular' | 'plural';
export type CaseId = 'nom' | 'gen' | 'dat' | 'acc' | 'inst' | 'prep';
export type Animacy = 'animate' | 'inanimate';

export const GENDERS: Gender[] = ['masculine', 'feminine', 'neuter'];
export const NUMBERS: GrammaticalNumber[] = ['singular', 'plural'];
export const PARTS_OF_SPEECH: PartOfSpeech[] = ['adjective', 'noun'];

export const GENDER_LABEL: Record<Gender, string> = {
  masculine: 'Masculine',
  feminine: 'Feminine',
  neuter: 'Neuter',
};

export const GENDER_ABBR: Record<Gender, string> = {
  masculine: 'M',
  feminine: 'F',
  neuter: 'N',
};

// ── Cases ───────────────────────────────────────────────────────────────────

export interface CaseInfo {
  id: CaseId;
  order: number;
  nameEn: string;
  nameRu: string;
  abbr: string;
  /** Plain-English summary of what the case is for. */
  usage: string;
  /** Identifying questions, split by number and gender (adjective / noun). */
  questions: Record<
    GrammaticalNumber,
    Record<Gender, { adjective: string; noun: string }>
  >;
  /** Prepositions (Russian) that govern this case — union of both PDF pages. */
  prepositions: string[];
}

export const CASES: CaseInfo[] = [
  {
    id: 'nom',
    order: 0,
    nameEn: 'Nominative',
    nameRu: 'Именительный',
    abbr: 'Nom',
    usage: 'The subject — who or what performs the action. The dictionary form.',
    questions: {
      singular: {
        masculine: { adjective: 'Какой?', noun: 'Кто? Что?' },
        feminine: { adjective: 'Какая?', noun: 'Кто? Что?' },
        neuter: { adjective: 'Какое?', noun: 'Что?' },
      },
      plural: {
        masculine: { adjective: 'Какие?', noun: 'Кто? Что?' },
        feminine: { adjective: 'Какие?', noun: 'Кто?' },
        neuter: { adjective: 'Какие?', noun: 'Что?' },
      },
    },
    prepositions: [],
  },
  {
    id: 'gen',
    order: 1,
    nameEn: 'Genitive',
    nameRu: 'Родительный',
    abbr: 'Gen',
    usage: 'Possession and absence — “of”, “from”, quantities, and negation.',
    questions: {
      singular: {
        masculine: { adjective: 'Какого?', noun: 'Кого? Чего?' },
        feminine: { adjective: 'Какой?', noun: 'Кого? Чего?' },
        neuter: { adjective: 'Какого?', noun: 'Чего?' },
      },
      plural: {
        masculine: { adjective: 'Каких?', noun: 'Кого? Чего?' },
        feminine: { adjective: 'Каких?', noun: 'Кого? Чего?' },
        neuter: { adjective: 'Каких?', noun: 'Чего?' },
      },
    },
    prepositions: [
      'из',
      'из-за',
      'без',
      'с',
      'от',
      'до',
      'у',
      'около',
      'напротив',
      'для',
      'после',
      'против',
      'вместо',
      'во время',
      'кроме',
      'возле',
    ],
  },
  {
    id: 'dat',
    order: 2,
    nameEn: 'Dative',
    nameRu: 'Дательный',
    abbr: 'Dat',
    usage: 'The indirect object — the recipient, “to” or “for” someone.',
    questions: {
      singular: {
        masculine: { adjective: 'Какому?', noun: 'Кому? Чему?' },
        feminine: { adjective: 'Какой?', noun: 'Кому? Чему?' },
        neuter: { adjective: 'Какому?', noun: 'Чему?' },
      },
      plural: {
        masculine: { adjective: 'Каким?', noun: 'Кому? Чему?' },
        feminine: { adjective: 'Каким?', noun: 'Кому? Чему?' },
        neuter: { adjective: 'Каким?', noun: 'Чему?' },
      },
    },
    prepositions: ['к', 'по', 'благодаря', 'согласно'],
  },
  {
    id: 'acc',
    order: 3,
    nameEn: 'Accusative',
    nameRu: 'Винительный',
    abbr: 'Acc',
    usage: 'The direct object — who or what receives the action; also destination.',
    questions: {
      singular: {
        masculine: { adjective: 'Какого? / Какой?', noun: 'Кого? / Что?' },
        feminine: { adjective: 'Какую?', noun: 'Кого? Что?' },
        neuter: { adjective: 'Какое?', noun: 'Что?' },
      },
      plural: {
        masculine: { adjective: 'Каких? / Какие?', noun: 'Кого? / Что?' },
        feminine: { adjective: 'Каких? / Какие?', noun: 'Кого? / Что?' },
        neuter: { adjective: 'Какие?', noun: 'Что?' },
      },
    },
    prepositions: ['в', 'на', 'через', 'за', 'под', 'несмотря на'],
  },
  {
    id: 'inst',
    order: 4,
    nameEn: 'Instrumental',
    nameRu: 'Творительный',
    abbr: 'Inst',
    usage: 'The means or company — “by”, “with”, the tool used to do something.',
    questions: {
      singular: {
        masculine: { adjective: 'С каким?', noun: 'С кем? С чем?' },
        feminine: { adjective: 'С какой?', noun: 'С кем? С чем?' },
        neuter: { adjective: 'С каким?', noun: 'С чем?' },
      },
      plural: {
        masculine: { adjective: 'С какими?', noun: 'С чем?' },
        feminine: { adjective: 'С какими?', noun: 'С чем?' },
        neuter: { adjective: 'С какими?', noun: 'С чем?' },
      },
    },
    prepositions: ['с', 'за', 'над', 'под', 'перед', 'рядом с', 'между'],
  },
  {
    id: 'prep',
    order: 5,
    nameEn: 'Prepositional',
    nameRu: 'Предложный',
    abbr: 'Prep',
    usage: 'Location and topic — “in”, “on”, “about”. Always used with a preposition.',
    questions: {
      singular: {
        masculine: { adjective: 'О (в) каком?', noun: 'О ком? О чём? Где?' },
        feminine: { adjective: 'О (в) какой?', noun: 'О ком? О чём? Где?' },
        neuter: { adjective: 'О (в) каком?', noun: 'О чём? Где?' },
      },
      plural: {
        masculine: { adjective: 'О (в) каких?', noun: 'О ком? О чём?' },
        feminine: { adjective: 'О (в) каких?', noun: 'О ком? О чём?' },
        neuter: { adjective: 'О (в) каких?', noun: 'О чём?' },
      },
    },
    prepositions: ['в', 'на', 'о', 'об', 'при'],
  },
];

export const CASE_BY_ID: Record<CaseId, CaseInfo> = Object.fromEntries(
  CASES.map((c) => [c.id, c]),
) as Record<CaseId, CaseInfo>;

// ── Endings matrix ────────────────────────────────────────────────────────────
// One cell per number × case × gender × part-of-speech, matching the PDF grid.
// `variants` are the individual ending forms (hard \ soft \ stressed, or the
// noun sub-type endings); `pattern` is the human-readable pattern string.
// `special` marks the accusative "= Nom / = Gen" rules.

export interface EndingCell {
  /** Display pattern, e.g. "ый · ий · ой" or "= Nom / = Gen (animate)". */
  pattern: string;
  /** Individual ending variants for highlighting, e.g. ["ый","ий","ой"]. "∅" = zero ending. */
  variants: string[];
  /** Accusative special rule, if any. */
  special?: 'acc-animacy' | 'acc-nom';
  note?: string;
}

type EndingRow = Record<Gender, { adjective: EndingCell; noun: EndingCell }>;
type EndingMatrix = Record<GrammaticalNumber, Record<CaseId, EndingRow>>;

export const ENDINGS: EndingMatrix = {
  singular: {
    nom: {
      masculine: {
        adjective: { pattern: 'ый · ий · ой', variants: ['ый', 'ий', 'ой'] },
        noun: { pattern: 'cons · й · ь', variants: ['∅', 'й', 'ь'] },
      },
      feminine: {
        adjective: { pattern: 'ая · яя', variants: ['ая', 'яя'] },
        noun: { pattern: 'а · я · ь', variants: ['а', 'я', 'ь'] },
      },
      neuter: {
        adjective: { pattern: 'ое · ее', variants: ['ое', 'ее'] },
        noun: { pattern: 'о · е', variants: ['о', 'е'] },
      },
    },
    gen: {
      masculine: {
        adjective: { pattern: 'ого · его', variants: ['ого', 'его'] },
        noun: { pattern: 'а · я', variants: ['а', 'я'] },
      },
      feminine: {
        adjective: { pattern: 'ой · ей', variants: ['ой', 'ей'] },
        noun: { pattern: 'ы · и', variants: ['ы', 'и'] },
      },
      neuter: {
        adjective: { pattern: 'ого · его', variants: ['ого', 'его'] },
        noun: { pattern: 'а · я', variants: ['а', 'я'] },
      },
    },
    dat: {
      masculine: {
        adjective: { pattern: 'ому · ему', variants: ['ому', 'ему'] },
        noun: { pattern: 'у · ю', variants: ['у', 'ю'] },
      },
      feminine: {
        adjective: { pattern: 'ой · ей', variants: ['ой', 'ей'] },
        noun: { pattern: 'е · и', variants: ['е', 'и'] },
      },
      neuter: {
        adjective: { pattern: 'ому · ему', variants: ['ому', 'ему'] },
        noun: { pattern: 'у · ю', variants: ['у', 'ю'] },
      },
    },
    acc: {
      masculine: {
        adjective: {
          pattern: 'animate = Gen · inanimate = Nom',
          variants: [],
          special: 'acc-animacy',
        },
        noun: {
          pattern: 'animate = Gen · inanimate = Nom',
          variants: [],
          special: 'acc-animacy',
        },
      },
      feminine: {
        adjective: { pattern: 'ую · юю', variants: ['ую', 'юю'] },
        noun: { pattern: 'у · ю · ь', variants: ['у', 'ю', 'ь'] },
      },
      neuter: {
        adjective: { pattern: '= Nom', variants: [], special: 'acc-nom' },
        noun: { pattern: '= Nom', variants: [], special: 'acc-nom' },
      },
    },
    inst: {
      masculine: {
        adjective: { pattern: 'ым · им', variants: ['ым', 'им'] },
        noun: { pattern: 'ом · ем', variants: ['ом', 'ем'] },
      },
      feminine: {
        adjective: { pattern: 'ой · ей', variants: ['ой', 'ей'] },
        noun: { pattern: 'ой · ей · ю', variants: ['ой', 'ей', 'ю'] },
      },
      neuter: {
        adjective: { pattern: 'ым · им', variants: ['ым', 'им'] },
        noun: { pattern: 'ом · ем', variants: ['ом', 'ем'] },
      },
    },
    prep: {
      masculine: {
        adjective: { pattern: 'ом · ем', variants: ['ом', 'ем'] },
        noun: { pattern: 'е · и · у', variants: ['е', 'и', 'у'] },
      },
      feminine: {
        adjective: { pattern: 'ой · ей', variants: ['ой', 'ей'] },
        noun: { pattern: 'е · и', variants: ['е', 'и'] },
      },
      neuter: {
        adjective: { pattern: 'ом · ем', variants: ['ом', 'ем'] },
        noun: { pattern: 'е · и', variants: ['е', 'и'] },
      },
    },
  },
  plural: {
    nom: {
      masculine: {
        adjective: { pattern: 'ые · ие', variants: ['ые', 'ие'] },
        noun: { pattern: 'и · ы · а · я', variants: ['и', 'ы', 'а', 'я'] },
      },
      feminine: {
        adjective: { pattern: 'ые · ие', variants: ['ые', 'ие'] },
        noun: { pattern: 'и · ы', variants: ['и', 'ы'] },
      },
      neuter: {
        adjective: { pattern: 'ые · ие', variants: ['ые', 'ие'] },
        noun: { pattern: 'а · я', variants: ['а', 'я'] },
      },
    },
    gen: {
      masculine: {
        adjective: { pattern: 'ых · их', variants: ['ых', 'их'] },
        noun: { pattern: 'ов · ев · ей', variants: ['ов', 'ев', 'ей'] },
      },
      feminine: {
        adjective: { pattern: 'ых · их', variants: ['ых', 'их'] },
        noun: { pattern: '∅ · ь · ей · ий', variants: ['∅', 'ь', 'ей', 'ий'] },
      },
      neuter: {
        adjective: { pattern: 'ых · их', variants: ['ых', 'их'] },
        noun: { pattern: '∅ · ей · ий · ев', variants: ['∅', 'ей', 'ий', 'ев'] },
      },
    },
    dat: {
      masculine: {
        adjective: { pattern: 'ым · им', variants: ['ым', 'им'] },
        noun: { pattern: 'ам · ям', variants: ['ам', 'ям'] },
      },
      feminine: {
        adjective: { pattern: 'ым · им', variants: ['ым', 'им'] },
        noun: { pattern: 'ам · ям', variants: ['ам', 'ям'] },
      },
      neuter: {
        adjective: { pattern: 'ым · им', variants: ['ым', 'им'] },
        noun: { pattern: 'ам · ям', variants: ['ам', 'ям'] },
      },
    },
    acc: {
      masculine: {
        adjective: {
          pattern: 'animate = Gen · inanimate = Nom',
          variants: [],
          special: 'acc-animacy',
        },
        noun: {
          pattern: 'animate = Gen · inanimate = Nom',
          variants: [],
          special: 'acc-animacy',
        },
      },
      feminine: {
        adjective: {
          pattern: 'animate = Gen · inanimate = Nom',
          variants: [],
          special: 'acc-animacy',
        },
        noun: {
          pattern: 'animate = Gen · inanimate = Nom',
          variants: [],
          special: 'acc-animacy',
        },
      },
      neuter: {
        adjective: { pattern: '= Nom', variants: [], special: 'acc-nom' },
        noun: { pattern: '= Nom', variants: [], special: 'acc-nom' },
      },
    },
    inst: {
      masculine: {
        adjective: { pattern: 'ыми · ими', variants: ['ыми', 'ими'] },
        noun: { pattern: 'ами · ями', variants: ['ами', 'ями'] },
      },
      feminine: {
        adjective: { pattern: 'ыми · ими', variants: ['ыми', 'ими'] },
        noun: { pattern: 'ами · ями', variants: ['ами', 'ями'] },
      },
      neuter: {
        adjective: { pattern: 'ыми · ими', variants: ['ыми', 'ими'] },
        noun: { pattern: 'ами · ями', variants: ['ами', 'ями'] },
      },
    },
    prep: {
      masculine: {
        adjective: { pattern: 'ых · их', variants: ['ых', 'их'] },
        noun: { pattern: 'ах · ях', variants: ['ах', 'ях'] },
      },
      feminine: {
        adjective: { pattern: 'ых · их', variants: ['ых', 'их'] },
        noun: { pattern: 'ах · ях', variants: ['ах', 'ях'] },
      },
      neuter: {
        adjective: { pattern: 'ых · их', variants: ['ых', 'их'] },
        noun: { pattern: 'ах · ях', variants: ['ах', 'ях'] },
      },
    },
  },
};

// ── Lexemes (the 12 example words + full paradigms) ──────────────────────────
// Each form stores the full word plus the grammatical `ending` to highlight.
// `ending: '∅'` marks a zero ending (e.g. genitive plural актрис, озёр).
// The stem is derived as form minus ending; the WordForm component splits on it.

export interface WordForm {
  /** The full inflected word. */
  form: string;
  /** The grammatical ending to highlight ("∅" = zero ending). */
  ending: string;
  /** Optional note, e.g. the accusative animacy rule applied. */
  note?: string;
}

export type CaseForms = Record<CaseId, WordForm>;

interface LexemeBase {
  id: string;
  lemma: string;
  gloss: string;
  translit: string;
  gender: Gender;
  /** Short descriptor of the declension sub-type, from the PDF grouping. */
  patternLabel: string;
}

export interface NounLexeme extends LexemeBase {
  pos: 'noun';
  animacy: Animacy;
  forms: Record<GrammaticalNumber, CaseForms>;
}

export interface AdjectiveLexeme extends LexemeBase {
  pos: 'adjective';
  /** hard / soft / stressed — the three adjective patterns. */
  hardness: 'hard' | 'soft' | 'stressed';
  forms: {
    singular: Record<Gender, CaseForms>;
    plural: CaseForms;
  };
}

export type Lexeme = NounLexeme | AdjectiveLexeme;

// Helper builders keep the paradigm literals compact and consistent.
const f = (form: string, ending: string, note?: string): WordForm =>
  note ? { form, ending, note } : { form, ending };

export const ADJECTIVES: AdjectiveLexeme[] = [
  {
    id: 'krasivyj',
    lemma: 'красивый',
    gloss: 'beautiful',
    translit: 'krasívyj',
    gender: 'masculine',
    pos: 'adjective',
    hardness: 'hard',
    patternLabel: 'Hard stem (-ый)',
    forms: {
      singular: {
        masculine: {
          nom: f('красивый', 'ый'),
          gen: f('красивого', 'ого'),
          dat: f('красивому', 'ому'),
          acc: f('красивый', 'ый', 'inanimate = Nominative'),
          inst: f('красивым', 'ым'),
          prep: f('красивом', 'ом'),
        },
        feminine: {
          nom: f('красивая', 'ая'),
          gen: f('красивой', 'ой'),
          dat: f('красивой', 'ой'),
          acc: f('красивую', 'ую'),
          inst: f('красивой', 'ой'),
          prep: f('красивой', 'ой'),
        },
        neuter: {
          nom: f('красивое', 'ое'),
          gen: f('красивого', 'ого'),
          dat: f('красивому', 'ому'),
          acc: f('красивое', 'ое', '= Nominative'),
          inst: f('красивым', 'ым'),
          prep: f('красивом', 'ом'),
        },
      },
      plural: {
        nom: f('красивые', 'ые'),
        gen: f('красивых', 'ых'),
        dat: f('красивым', 'ым'),
        acc: f('красивые', 'ые', 'inanimate = Nominative'),
        inst: f('красивыми', 'ыми'),
        prep: f('красивых', 'ых'),
      },
    },
  },
  {
    id: 'vcherashnij',
    lemma: 'вчерашний',
    gloss: "yesterday's",
    translit: 'vcheráshnij',
    gender: 'masculine',
    pos: 'adjective',
    hardness: 'soft',
    patternLabel: 'Soft stem (-ий)',
    forms: {
      singular: {
        masculine: {
          nom: f('вчерашний', 'ий'),
          gen: f('вчерашнего', 'его'),
          dat: f('вчерашнему', 'ему'),
          acc: f('вчерашний', 'ий', 'inanimate = Nominative'),
          inst: f('вчерашним', 'им'),
          prep: f('вчерашнем', 'ем'),
        },
        feminine: {
          nom: f('вчерашняя', 'яя'),
          gen: f('вчерашней', 'ей'),
          dat: f('вчерашней', 'ей'),
          acc: f('вчерашнюю', 'юю'),
          inst: f('вчерашней', 'ей'),
          prep: f('вчерашней', 'ей'),
        },
        neuter: {
          nom: f('вчерашнее', 'ее'),
          gen: f('вчерашнего', 'его'),
          dat: f('вчерашнему', 'ему'),
          acc: f('вчерашнее', 'ее', '= Nominative'),
          inst: f('вчерашним', 'им'),
          prep: f('вчерашнем', 'ем'),
        },
      },
      plural: {
        nom: f('вчерашние', 'ие'),
        gen: f('вчерашних', 'их'),
        dat: f('вчерашним', 'им'),
        acc: f('вчерашние', 'ие', 'inanimate = Nominative'),
        inst: f('вчерашними', 'ими'),
        prep: f('вчерашних', 'их'),
      },
    },
  },
  {
    id: 'bolshoj',
    lemma: 'большой',
    gloss: 'big',
    translit: 'bolshój',
    gender: 'masculine',
    pos: 'adjective',
    hardness: 'stressed',
    patternLabel: 'Stressed ending (-ой)',
    forms: {
      singular: {
        masculine: {
          nom: f('большой', 'ой'),
          gen: f('большого', 'ого'),
          dat: f('большому', 'ому'),
          acc: f('большой', 'ой', 'inanimate = Nominative'),
          inst: f('большим', 'им'),
          prep: f('большом', 'ом'),
        },
        feminine: {
          nom: f('большая', 'ая'),
          gen: f('большой', 'ой'),
          dat: f('большой', 'ой'),
          acc: f('большую', 'ую'),
          inst: f('большой', 'ой'),
          prep: f('большой', 'ой'),
        },
        neuter: {
          nom: f('большое', 'ое'),
          gen: f('большого', 'ого'),
          dat: f('большому', 'ому'),
          acc: f('большое', 'ое', '= Nominative'),
          inst: f('большим', 'им'),
          prep: f('большом', 'ом'),
        },
      },
      plural: {
        nom: f('большие', 'ие'),
        gen: f('больших', 'их'),
        dat: f('большим', 'им'),
        acc: f('большие', 'ие', 'inanimate = Nominative'),
        inst: f('большими', 'ими'),
        prep: f('больших', 'их'),
      },
    },
  },
];

export const NOUNS: NounLexeme[] = [
  // ── Masculine ──────────────────────────────────────────────────────────────
  {
    id: 'akter',
    lemma: 'актёр',
    gloss: 'actor',
    translit: 'aktjór',
    gender: 'masculine',
    pos: 'noun',
    animacy: 'animate',
    patternLabel: 'Animate, hard consonant',
    forms: {
      singular: {
        nom: f('актёр', '∅'),
        gen: f('актёра', 'а'),
        dat: f('актёру', 'у'),
        acc: f('актёра', 'а', 'animate = Genitive'),
        inst: f('актёром', 'ом'),
        prep: f('актёре', 'е'),
      },
      plural: {
        nom: f('актёры', 'ы'),
        gen: f('актёров', 'ов'),
        dat: f('актёрам', 'ам'),
        acc: f('актёров', 'ов', 'animate = Genitive'),
        inst: f('актёрами', 'ами'),
        prep: f('актёрах', 'ах'),
      },
    },
  },
  {
    id: 'spektakl',
    lemma: 'спектакль',
    gloss: 'performance, show',
    translit: 'spektákl’',
    gender: 'masculine',
    pos: 'noun',
    animacy: 'inanimate',
    patternLabel: 'Inanimate, soft -ь',
    forms: {
      singular: {
        nom: f('спектакль', 'ь'),
        gen: f('спектакля', 'я'),
        dat: f('спектаклю', 'ю'),
        acc: f('спектакль', 'ь', 'inanimate = Nominative'),
        inst: f('спектаклем', 'ем'),
        prep: f('спектакле', 'е'),
      },
      plural: {
        nom: f('спектакли', 'и'),
        gen: f('спектаклей', 'ей'),
        dat: f('спектаклям', 'ям'),
        acc: f('спектакли', 'и', 'inanimate = Nominative'),
        inst: f('спектаклями', 'ями'),
        prep: f('спектаклях', 'ях'),
      },
    },
  },
  {
    id: 'sanatorij',
    lemma: 'санаторий',
    gloss: 'sanatorium',
    translit: 'sanatórij',
    gender: 'masculine',
    pos: 'noun',
    animacy: 'inanimate',
    patternLabel: 'Inanimate, -й',
    forms: {
      singular: {
        nom: f('санаторий', 'й'),
        gen: f('санатория', 'я'),
        dat: f('санаторию', 'ю'),
        acc: f('санаторий', 'й', 'inanimate = Nominative'),
        inst: f('санаторием', 'ем'),
        prep: f('санатории', 'и'),
      },
      plural: {
        nom: f('санатории', 'и'),
        gen: f('санаториев', 'ев'),
        dat: f('санаториям', 'ям'),
        acc: f('санатории', 'и', 'inanimate = Nominative'),
        inst: f('санаториями', 'ями'),
        prep: f('санаториях', 'ях'),
      },
    },
  },
  // ── Feminine ─────────────────────────────────────────────────────────────
  {
    id: 'aktrisa',
    lemma: 'актриса',
    gloss: 'actress',
    translit: 'aktrísa',
    gender: 'feminine',
    pos: 'noun',
    animacy: 'animate',
    patternLabel: 'Animate, -а',
    forms: {
      singular: {
        nom: f('актриса', 'а'),
        gen: f('актрисы', 'ы'),
        dat: f('актрисе', 'е'),
        acc: f('актрису', 'у'),
        inst: f('актрисой', 'ой'),
        prep: f('актрисе', 'е'),
      },
      plural: {
        nom: f('актрисы', 'ы'),
        gen: f('актрис', '∅'),
        dat: f('актрисам', 'ам'),
        acc: f('актрис', '∅', 'animate = Genitive'),
        inst: f('актрисами', 'ами'),
        prep: f('актрисах', 'ах'),
      },
    },
  },
  {
    id: 'lekciya',
    lemma: 'лекция',
    gloss: 'lecture',
    translit: 'léktsiya',
    gender: 'feminine',
    pos: 'noun',
    animacy: 'inanimate',
    patternLabel: 'Inanimate, -ия',
    forms: {
      singular: {
        nom: f('лекция', 'я'),
        gen: f('лекции', 'и'),
        dat: f('лекции', 'и'),
        acc: f('лекцию', 'ю'),
        inst: f('лекцией', 'ей'),
        prep: f('лекции', 'и'),
      },
      plural: {
        nom: f('лекции', 'и'),
        gen: f('лекций', 'й'),
        dat: f('лекциям', 'ям'),
        acc: f('лекции', 'и', 'inanimate = Nominative'),
        inst: f('лекциями', 'ями'),
        prep: f('лекциях', 'ях'),
      },
    },
  },
  {
    id: 'ploshchad',
    lemma: 'площадь',
    gloss: 'square (plaza)',
    translit: 'plóshchad’',
    gender: 'feminine',
    pos: 'noun',
    animacy: 'inanimate',
    patternLabel: 'Inanimate, soft -ь',
    forms: {
      singular: {
        nom: f('площадь', 'ь'),
        gen: f('площади', 'и'),
        dat: f('площади', 'и'),
        acc: f('площадь', 'ь', 'inanimate = Nominative'),
        inst: f('площадью', 'ю'),
        prep: f('площади', 'и'),
      },
      plural: {
        nom: f('площади', 'и'),
        gen: f('площадей', 'ей'),
        dat: f('площадям', 'ям'),
        acc: f('площади', 'и', 'inanimate = Nominative'),
        inst: f('площадями', 'ями'),
        prep: f('площадях', 'ях'),
      },
    },
  },
  // ── Neuter ─────────────────────────────────────────────────────────────────
  {
    id: 'plate',
    lemma: 'платье',
    gloss: 'dress',
    translit: 'plát’ye',
    gender: 'neuter',
    pos: 'noun',
    animacy: 'inanimate',
    patternLabel: 'Inanimate, -ье',
    forms: {
      singular: {
        nom: f('платье', 'е'),
        gen: f('платья', 'я'),
        dat: f('платью', 'ю'),
        acc: f('платье', 'е', '= Nominative'),
        inst: f('платьем', 'ем'),
        prep: f('платье', 'е'),
      },
      plural: {
        nom: f('платья', 'я'),
        gen: f('платьев', 'ев'),
        dat: f('платьям', 'ям'),
        acc: f('платья', 'я', '= Nominative'),
        inst: f('платьями', 'ями'),
        prep: f('платьях', 'ях'),
      },
    },
  },
  {
    id: 'soobshchenie',
    lemma: 'сообщение',
    gloss: 'message',
    translit: 'soobshchéniye',
    gender: 'neuter',
    pos: 'noun',
    animacy: 'inanimate',
    patternLabel: 'Inanimate, -ие',
    forms: {
      singular: {
        nom: f('сообщение', 'е'),
        gen: f('сообщения', 'я'),
        dat: f('сообщению', 'ю'),
        acc: f('сообщение', 'е', '= Nominative'),
        inst: f('сообщением', 'ем'),
        prep: f('сообщении', 'и'),
      },
      plural: {
        nom: f('сообщения', 'я'),
        gen: f('сообщений', 'й'),
        dat: f('сообщениям', 'ям'),
        acc: f('сообщения', 'я', '= Nominative'),
        inst: f('сообщениями', 'ями'),
        prep: f('сообщениях', 'ях'),
      },
    },
  },
  {
    id: 'ozero',
    lemma: 'озеро',
    gloss: 'lake',
    translit: 'ózero',
    gender: 'neuter',
    pos: 'noun',
    animacy: 'inanimate',
    patternLabel: 'Inanimate, -о',
    forms: {
      singular: {
        nom: f('озеро', 'о'),
        gen: f('озера', 'а'),
        dat: f('озеру', 'у'),
        acc: f('озеро', 'о', '= Nominative'),
        inst: f('озером', 'ом'),
        prep: f('озере', 'е'),
      },
      plural: {
        nom: f('озёра', 'а'),
        gen: f('озёр', '∅'),
        dat: f('озёрам', 'ам'),
        acc: f('озёра', 'а', '= Nominative'),
        inst: f('озёрами', 'ами'),
        prep: f('озёрах', 'ах'),
      },
    },
  },
];

export const LEXEMES: Lexeme[] = [...ADJECTIVES, ...NOUNS];

export const LEXEME_BY_ID: Record<string, Lexeme> = Object.fromEntries(
  LEXEMES.map((l) => [l.id, l]),
);

/** The three example words for a PDF cell, declined into the given case. */
export function cellForms(
  number: GrammaticalNumber,
  gender: Gender,
  pos: PartOfSpeech,
  caseId: CaseId,
): { lexeme: Lexeme; form: WordForm }[] {
  if (pos === 'adjective') {
    return ADJECTIVES.map((adj) => ({
      lexeme: adj,
      form:
        number === 'singular'
          ? adj.forms.singular[gender][caseId]
          : adj.forms.plural[caseId],
    }));
  }
  return NOUNS.filter((n) => n.gender === gender).map((n) => ({
    lexeme: n,
    form: n.forms[number][caseId],
  }));
}

/** The three example words shown per PDF cell (nominative), for headings. */
export function exampleWords(
  number: GrammaticalNumber,
  gender: Gender,
  pos: PartOfSpeech,
): { lexeme: Lexeme; form: WordForm }[] {
  return cellForms(number, gender, pos, 'nom');
}

// ── Prepositions ─────────────────────────────────────────────────────────────
// Each preposition records the case(s) it governs, with a case-specific gloss.

export interface PrepositionUse {
  case: CaseId;
  gloss: string;
}

export interface Preposition {
  id: string;
  ru: string;
  uses: PrepositionUse[];
}

export const PREPOSITIONS: Preposition[] = [
  // Genitive
  { id: 'iz', ru: 'из', uses: [{ case: 'gen', gloss: 'from, out of' }] },
  { id: 'iz-za', ru: 'из-за', uses: [{ case: 'gen', gloss: 'because of, from behind' }] },
  { id: 'bez', ru: 'без', uses: [{ case: 'gen', gloss: 'without' }] },
  {
    id: 's',
    ru: 'с',
    uses: [
      { case: 'gen', gloss: 'from, off (a surface)' },
      { case: 'inst', gloss: 'with (together with)' },
    ],
  },
  { id: 'ot', ru: 'от', uses: [{ case: 'gen', gloss: 'from (a person / source)' }] },
  { id: 'do', ru: 'до', uses: [{ case: 'gen', gloss: 'until, up to, before' }] },
  { id: 'u', ru: 'у', uses: [{ case: 'gen', gloss: 'at, by, near; to have' }] },
  { id: 'okolo', ru: 'около', uses: [{ case: 'gen', gloss: 'near, about' }] },
  { id: 'naprotiv', ru: 'напротив', uses: [{ case: 'gen', gloss: 'opposite, across from' }] },
  { id: 'dlya', ru: 'для', uses: [{ case: 'gen', gloss: 'for (the sake of)' }] },
  { id: 'posle', ru: 'после', uses: [{ case: 'gen', gloss: 'after' }] },
  {
    id: 'protiv',
    ru: 'против',
    uses: [{ case: 'gen', gloss: 'against, opposite' }],
  },
  { id: 'vmesto', ru: 'вместо', uses: [{ case: 'gen', gloss: 'instead of' }] },
  { id: 'vo-vremya', ru: 'во время', uses: [{ case: 'gen', gloss: 'during' }] },
  { id: 'krome', ru: 'кроме', uses: [{ case: 'gen', gloss: 'except, besides' }] },
  { id: 'vozle', ru: 'возле', uses: [{ case: 'gen', gloss: 'beside, near' }] },

  // Dative
  { id: 'k', ru: 'к', uses: [{ case: 'dat', gloss: 'towards, to (a person)' }] },
  {
    id: 'po',
    ru: 'по',
    uses: [{ case: 'dat', gloss: 'along, according to, around' }],
  },
  { id: 'blagodarya', ru: 'благодаря', uses: [{ case: 'dat', gloss: 'thanks to' }] },
  { id: 'soglasno', ru: 'согласно', uses: [{ case: 'dat', gloss: 'according to' }] },

  // Accusative
  {
    id: 'v',
    ru: 'в',
    uses: [
      { case: 'acc', gloss: 'into, to (motion)' },
      { case: 'prep', gloss: 'in, at (location)' },
    ],
  },
  {
    id: 'na',
    ru: 'на',
    uses: [
      { case: 'acc', gloss: 'onto, to (motion)' },
      { case: 'prep', gloss: 'on, at (location)' },
    ],
  },
  { id: 'cherez', ru: 'через', uses: [{ case: 'acc', gloss: 'through, across, in (time)' }] },
  {
    id: 'za',
    ru: 'за',
    uses: [
      { case: 'acc', gloss: 'for, behind (motion)' },
      { case: 'inst', gloss: 'behind, beyond (location)' },
    ],
  },
  {
    id: 'pod',
    ru: 'под',
    uses: [
      { case: 'acc', gloss: 'under (motion)' },
      { case: 'inst', gloss: 'under (location)' },
    ],
  },
  { id: 'nesmotrya-na', ru: 'несмотря на', uses: [{ case: 'acc', gloss: 'despite, in spite of' }] },

  // Instrumental
  { id: 'nad', ru: 'над', uses: [{ case: 'inst', gloss: 'above, over' }] },
  { id: 'pered', ru: 'перед', uses: [{ case: 'inst', gloss: 'in front of, before' }] },
  { id: 'ryadom-s', ru: 'рядом с', uses: [{ case: 'inst', gloss: 'next to, beside' }] },
  { id: 'mezhdu', ru: 'между', uses: [{ case: 'inst', gloss: 'between' }] },

  // Prepositional
  { id: 'o', ru: 'о', uses: [{ case: 'prep', gloss: 'about, concerning' }] },
  { id: 'ob', ru: 'об', uses: [{ case: 'prep', gloss: 'about (before a vowel)' }] },
  { id: 'pri', ru: 'при', uses: [{ case: 'prep', gloss: 'at, by, in the presence of' }] },
];

/** Prepositions that govern a given case, with the case-specific gloss. */
export function prepositionsForCase(
  caseId: CaseId,
): { preposition: Preposition; gloss: string }[] {
  return PREPOSITIONS.filter((p) => p.uses.some((u) => u.case === caseId)).map(
    (p) => ({
      preposition: p,
      gloss: p.uses.find((u) => u.case === caseId)!.gloss,
    }),
  );
}
