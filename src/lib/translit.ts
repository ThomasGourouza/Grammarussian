// Deterministic Cyrillic → Latin transliteration for learner support.
// Follows a readable, pronunciation-oriented scheme (close to the popular
// "scientific/BGN" hybrid) rather than a strict standard, since the goal is to
// help a learner sound the word out.

const MAP: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh',
  з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
  п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
  ч: 'ch', ш: 'sh', щ: 'shch', ъ: '”', ы: 'y', ь: '’', э: 'e',
  ю: 'yu', я: 'ya',
};

/** Transliterate a Cyrillic string to Latin, preserving capitalization. */
export function transliterate(input: string): string {
  let out = '';
  for (const ch of input) {
    const lower = ch.toLowerCase();
    const mapped = MAP[lower];
    if (mapped === undefined) {
      out += ch; // spaces, punctuation, already-Latin, etc.
      continue;
    }
    if (ch !== lower && mapped.length > 0) {
      // Capitalize the first letter of the mapped sequence.
      out += mapped.charAt(0).toUpperCase() + mapped.slice(1);
    } else {
      out += mapped;
    }
  }
  return out;
}
