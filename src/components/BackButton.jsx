import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

// Global Back button — the Shell renders it at the top of the content area,
// in the same spot on every inner page. Visibility rule (see AppContext):
// it appears only when the history stack has somewhere to go back to, and
// never on Home. It can never appear on the Login screen, because the
// login gate renders no Shell chrome at all — and going back never logs
// anyone out; it only walks the in-app page stack.
// The chevron is drawn pointing left (back in LTR); index.css flips it
// with scaleX(-1) under [dir='rtl'] so in Arabic it points right.
export default function BackButton() {
  const { route, canGoBack, goBack, t } = useApp();

  // Bonus keyboard shortcut: Alt+ArrowLeft goes back, browser-style.
  // Ignored while typing in a form field, and only bound while there is
  // somewhere to go back to.
  useEffect(() => {
    if (!canGoBack) return undefined;
    const onKey = (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (e.altKey && e.key === 'ArrowLeft' && !/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) {
        e.preventDefault();
        goBack();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [canGoBack, goBack]);

  if (route.name === 'home' || !canGoBack) return null;

  return (
    <div className="back-row">
      <button type="button" className="btn ghost back-btn" onClick={goBack} aria-label={t('back')}>
        <svg
          className="back-chevron"
          width="18" height="18" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true" focusable="false"
        >
          <path d="M14.5 5.5 8 12l6.5 6.5" />
        </svg>
        <span>{t('back')}</span>
      </button>
    </div>
  );
}
