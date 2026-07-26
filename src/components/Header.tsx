import type { RouteId } from '../lib/useHashRoute';
import { Nav } from './Nav';
import { ThemeToggle } from './ThemeToggle';
import { TranslitToggle } from './TranslitToggle';

export function Header({
  current,
  onNavigate,
}: {
  current: RouteId;
  onNavigate: (id: RouteId) => void;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 py-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group flex items-center gap-3 text-left"
            aria-label="Grammarussian home"
          >
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent font-display text-2xl font-black text-white shadow-sm transition-transform group-hover:-rotate-6"
            >
              Я
            </span>
            <span className="leading-none">
              <span className="block font-display text-xl font-bold tracking-tight">
                Grammarussian
              </span>
              <span className="mt-0.5 block font-sans text-[0.7rem] tracking-[0.18em] text-faint uppercase">
                The Russian Case System
              </span>
            </span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <TranslitToggle />
            <ThemeToggle />
          </div>
        </div>

        <div className="pb-1">
          <Nav current={current} onNavigate={onNavigate} />
        </div>
      </div>
    </header>
  );
}
