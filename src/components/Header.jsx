import { useApp } from '../context/AppContext';
import Notifications from './Notifications';

// Header navigation adapts to the signed-in ACCOUNT: everyone sees the
// marketplace sections; the Sell entry appears only for seller/dealer
// accounts, and the Edit-mode toggle only for the admin account. There is
// no role switching anywhere — the account you signed in with is who you
// are throughout the site.
function initials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'EV';
}

export default function Header() {
  // Header navigation is TAB-style (goTab): every destination here is a
  // top-level root, so it resets the Back history — see AppContext.
  const {
    t, L, lang, setLang, theme, setTheme, route, goTab, compare, favs, user, can,
    editMode, toggleEditMode,
  } = useApp();
  const firstName = user ? String(L(user.name) || '').split(/\s+/)[0] : '';

  const NAV = [
    ['home', 'home'], ['catalog', 'catalog'], ['parts', 'parts'],
    ['partners', 'partners'], ['charging', 'charging'], ['tracking', 'tracking'],
    ...(can.sell ? [['sell', 'sell']] : []),
  ];

  return (
    <header className="header">
      <button className="brand" onClick={() => goTab('home')} aria-label={t('brand')}>
        <span className="brand-mark" aria-hidden="true">⚡</span>
        <span className="brand-text">{t('brand')}</span>
      </button>
      <nav className="main-nav" aria-label="main">
        {NAV.map(([name, key]) => (
          <button key={name} className={route.name === name ? 'nav-link active' : 'nav-link'} onClick={() => goTab(name)}>
            {t(key)}
          </button>
        ))}
        <button className={route.name === 'compare' ? 'nav-link active' : 'nav-link'} onClick={() => goTab('compare')}>
          {t('compare')}{compare.length ? ` (${compare.length})` : ''}
        </button>
      </nav>
      <div className="header-actions">
        {can.isAdmin && (
          <button
            className={editMode ? 'chip-btn edit-toggle active' : 'chip-btn edit-toggle'}
            onClick={toggleEditMode}
            aria-pressed={editMode}
          >
            ✎ {t('editMode')}
          </button>
        )}
        <Notifications />
        <button
          className={route.name === 'favorites' ? 'chip-btn fav-btn active' : 'chip-btn fav-btn'}
          onClick={() => goTab('favorites')}
          aria-label={t('favorites')}
        >
          {favs.length > 0 ? '♥' : '♡'}
          {favs.length > 0 && <span className="fav-count">{favs.length}</span>}
        </button>
        <button className="chip-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? `☀ ${t('light')}` : `☾ ${t('dark')}`}
        </button>
        <button className="chip-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{t('langName')}</button>
        {user && (
          <button
            className={route.name === 'profile' ? 'avatar-btn active' : 'avatar-btn'}
            onClick={() => goTab('profile')}
            aria-label={t('profile')}
          >
            <span className="avatar" aria-hidden="true">{initials(L(user.name))}</span>
            <span className="avatar-name">{firstName}</span>
          </button>
        )}
      </div>
    </header>
  );
}
