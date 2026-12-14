import { useEffect, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useProgress } from '../../progress/ProgressContext';
import { effectiveStreak } from '../../services/progress';
import { Logo } from '../common/Mountains';
import { cx } from '../common/helpers';
import { CourseSwitcher } from './CourseSwitcher';
import { useCourse } from '../../progress/useCourse';
import { useNow } from '../../utils/useNow';

const primaryNav = [
  { to: '/learn', label: 'Learn', icon: '🏠' },
  { to: '/courses', label: 'Course', icon: '🗺️' },
  { to: '/practice', label: 'Practice', icon: '🎯' },
  { to: '/vocabulary', label: 'Words', icon: '📖' },
  { to: '/more', label: 'More', icon: '☰' },
];

const desktopNav = [
  { to: '/learn', label: 'Learn' },
  { to: '/courses', label: 'Course' },
  { to: '/practice', label: 'Practice' },
  { to: '/vocabulary', label: 'Vocabulary' },
  { to: '/grammar', label: 'Grammar' },
  { to: '/conversations', label: 'Conversations' },
  { to: '/more', label: 'More' },
];

/** Routes shown full-screen without navigation (focused study). */
const FOCUS_ROUTES = [/^\/lesson\/[^/]+\/practice/, /^\/assessment\//, /^\/practice\/session/];

export function AppShell({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const { state } = useProgress();
  const course = useCourse();
  const focus = FOCUS_ROUTES.some((r) => r.test(pathname));
  const now = useNow();
  const streak = effectiveStreak(state, now);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', state.settings.reduceMotion);
  }, [state.settings.reduceMotion]);

  return (
    <div className="min-h-dvh">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      {!focus && (
        <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-stone-50/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:gap-3 sm:px-4">
            <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Pahari languages course home">
              <Logo className="h-9 w-9" />
            </Link>
            <CourseSwitcher />
            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
              {desktopNav.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    cx('rounded-lg px-3 py-2 text-sm font-medium', isActive ? 'bg-pine-100 text-pine-800' : 'text-stone-600 hover:bg-stone-100')
                  }
                >
                  {n.label}
                </NavLink>
              ))}
            </nav>
            <div className="ml-auto flex items-center gap-1 text-sm font-semibold">
              <Link to="/progress" className="hidden items-center gap-1 rounded-lg px-2 py-1 text-marigold-600 hover:bg-marigold-50 sm:flex" title="Daily streak">
                <span aria-hidden>🔥</span>
                <span data-testid="streak">{streak}</span>
                <span className="sr-only">day streak</span>
              </Link>
              <Link to="/progress" className="flex items-center gap-1 rounded-lg px-2 py-1 text-pine-700 hover:bg-pine-50" title="Experience points">
                <span aria-hidden>⭐</span>
                <span data-testid="xp">{state.xp}</span>
                <span className="sr-only">XP</span>
              </Link>
              <Link to="/settings" className="rounded-lg p-2 text-stone-500 hover:bg-stone-100" aria-label="Settings">
                ⚙️
              </Link>
            </div>
          </div>
        </header>
      )}

      <main id="main" className={cx('mx-auto max-w-6xl px-4', focus ? 'py-6' : 'pb-28 pt-6 lg:pb-16')}>
        {children}
      </main>

      {!focus && (
        <>
          <footer className="hidden border-t border-stone-200 bg-white/50 lg:block">
            <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-4 py-6 text-sm text-stone-500">
              <span>Garhwali and Nepali courses · free and open</span>
              <Link to="/about" className="hover:text-pine-700">About {course.name}</Link>
              <Link to="/sources" className="hover:text-pine-700">Sources & verification</Link>
              <Link to="/dialects" className="hover:text-pine-700">{course.variationTitle}</Link>
              <Link to="/settings" className="hover:text-pine-700">Settings</Link>
            </div>
          </footer>
          <nav
            className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
            aria-label="Bottom navigation"
          >
            <div className="mx-auto grid max-w-md grid-cols-5">
              {primaryNav.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  className={({ isActive }) =>
                    cx('flex flex-col items-center gap-0.5 py-2 text-[11px] font-semibold', isActive ? 'text-pine-700' : 'text-stone-500')
                  }
                >
                  <span className="text-lg" aria-hidden>
                    {n.icon}
                  </span>
                  {n.label}
                </NavLink>
              ))}
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
