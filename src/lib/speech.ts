// A tiny wrapper around the Web Speech API's speechSynthesis, tuned for
// Russian (ru-RU). Degrades gracefully when the browser has no Russian voice
// or no speech support at all.

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  if (cachedVoices.length === 0) {
    cachedVoices = window.speechSynthesis.getVoices();
  }
  return cachedVoices;
}

// Voices can load asynchronously; refresh the cache when they arrive.
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

/** Whether the browser supports speech synthesis at all. */
export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

/** Whether a Russian-language voice is available. */
export function hasRussianVoice(): boolean {
  return loadVoices().some((v) => v.lang.toLowerCase().startsWith('ru'));
}

function pickRussianVoice(): SpeechSynthesisVoice | undefined {
  const voices = loadVoices();
  return (
    voices.find((v) => v.lang.toLowerCase() === 'ru-ru') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('ru'))
  );
}

/**
 * Speak a Russian word/phrase. Cancels any in-flight utterance first so rapid
 * clicks feel responsive. Returns false if speech is unsupported.
 */
export function speak(text: string): boolean {
  if (!isSpeechSupported()) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ru-RU';
  utter.rate = 0.85;
  utter.pitch = 1;
  const voice = pickRussianVoice();
  if (voice) utter.voice = voice;
  synth.speak(utter);
  return true;
}
