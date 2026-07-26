import { useCallback, useEffect, useState } from 'react';

export type RouteId = 'home' | 'tables' | 'explorer' | 'prepositions' | 'practice';

export const ROUTES: RouteId[] = [
  'home',
  'tables',
  'explorer',
  'prepositions',
  'practice',
];

export interface Route {
  id: RouteId;
  /** Optional query params after the id, e.g. #/tables?case=gen. */
  params: URLSearchParams;
}

function parseHash(hash: string): Route {
  // Strip leading "#" and "/".
  const raw = hash.replace(/^#\/?/, '');
  const [path, query = ''] = raw.split('?');
  const id = (ROUTES as string[]).includes(path) ? (path as RouteId) : 'home';
  return { id, params: new URLSearchParams(query) };
}

/**
 * A dependency-free hash router. Returns the current route and a navigate
 * function that updates the URL hash (which enables the browser back button
 * and shareable deep links like #/tables?case=gen).
 */
export function useHashRoute(): {
  route: Route;
  navigate: (id: RouteId, params?: Record<string, string>) => void;
} {
  const [route, setRoute] = useState<Route>(() =>
    parseHash(typeof window === 'undefined' ? '' : window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    // Ensure there's always a hash so the initial state is explicit.
    if (!window.location.hash) window.location.replace('#/home');
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback(
    (id: RouteId, params?: Record<string, string>) => {
      const query = params
        ? '?' + new URLSearchParams(params).toString()
        : '';
      window.location.hash = `#/${id}${query}`;
      // Scroll to top on navigation, mirroring a real page change.
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  return { route, navigate };
}
