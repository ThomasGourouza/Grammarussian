import type { RouteId } from '../lib/useHashRoute';

interface NavItem {
  id: RouteId;
  label: string;
}

const ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'tables', label: 'Reference Tables' },
  { id: 'explorer', label: 'Declension Explorer' },
  { id: 'prepositions', label: 'Prepositions' },
  { id: 'practice', label: 'Practice' },
];

export function Nav({
  current,
  onNavigate,
}: {
  current: RouteId;
  onNavigate: (id: RouteId) => void;
}) {
  return (
    <nav
      aria-label="Sections"
      className="thin-scroll -mx-1 flex gap-1 overflow-x-auto px-1"
    >
      {ITEMS.map((item) => {
        const active = item.id === current;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`relative shrink-0 rounded-md px-3 py-2 font-sans text-sm font-medium whitespace-nowrap transition-colors ${
              active
                ? 'text-accent'
                : 'text-muted hover:text-ink'
            }`}
          >
            {item.label}
            <span
              className={`absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent transition-transform ${
                active ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
