import { Header } from './components/Header';
import { SettingsProvider } from './lib/settings';
import { useHashRoute, type RouteId } from './lib/useHashRoute';
import { HomePage } from './pages/HomePage';
import { TablesPage } from './pages/TablesPage';
import { ExplorerPage } from './pages/ExplorerPage';
import { PrepositionsPage } from './pages/PrepositionsPage';
import { PracticePage } from './pages/PracticePage';

function Router() {
  const { route, navigate } = useHashRoute();
  const go = (id: RouteId, params?: Record<string, string>) =>
    navigate(id, params);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header current={route.id} onNavigate={go} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <div key={route.id} className="animate-fade">
          {route.id === 'home' && <HomePage onNavigate={go} />}
          {route.id === 'tables' && <TablesPage route={route} />}
          {route.id === 'explorer' && <ExplorerPage route={route} />}
          {route.id === 'prepositions' && <PrepositionsPage />}
          {route.id === 'practice' && <PracticePage />}
        </div>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="font-serif text-sm text-muted">
            <span className="font-display text-base font-bold text-ink">
              Grammarussian
            </span>{' '}
            — every ending, paradigm, and preposition is transcribed verbatim
            from{' '}
            <em>Russian Case Endings: Adjectives and Nouns</em> (Singular &amp;
            Plural reference tables).
          </p>
          <p className="mt-2 font-sans text-xs text-faint">
            Built with React, Vite &amp; Tailwind CSS · ru-RU audio via the Web
            Speech API · no data leaves your browser.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <Router />
    </SettingsProvider>
  );
}
