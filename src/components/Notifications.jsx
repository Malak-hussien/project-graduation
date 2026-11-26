import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

// Notifications center — the header bell with an unread badge and a panel.
// The list itself is generated in AppContext at the moment each event
// happens (booking, tracking advance, approval gate, listing decision,
// saved-search match); this component only renders the current user's
// slice, marks things read, and navigates on click.
const TYPE_ICONS = {
  booking: '▣', tracking: '◔', delivered: '✓', waiting: '⏳',
  approval: '⚠', listing: '＋', search: '⌕',
};

export default function Notifications() {
  const { t, L, notifications, unreadCount, markRead, markAllRead, go, notifSignal } = useApp();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  // Other surfaces can ask the bell to open (same signal pattern
  // as the chatbot's openChat).
  useEffect(() => { if (notifSignal > 0) setOpen(true); }, [notifSignal]);

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open ]);

  function openItem(n) {
    markRead(n.id);
    setOpen(false);
    if (n.route) go(n.route.name, n.route.params || {});
  }

  return (
    <div className="notif-wrap" ref={wrapRef}>
      <button
        className={open ? 'chip-btn bell-btn active' : 'chip-btn bell-btn'}
        onClick={() => setOpen((o) => !o)}
        aria-label={t('notifications')}
        aria-expanded={open}
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
        </svg>
        {unreadCount > 0 && <span className="fav-count">{unreadCount}</span>}
      </button>
      {open && (
        <div className="notif-panel" role="menu" aria-label={t('notifications')}>
          <div className="notif-head">
            <strong>{t('notifications')}</strong>
            {unreadCount > 0 && (
              <button className="linklike" onClick={markAllRead}>{t('markAllRead')}</button>
            )}
          </div>
          {notifications.length === 0 ? (
            <p className="notif-empty">{t('noNotifications')}</p>
          ) : (
            <ul className="notif-list">
              {notifications.map((n) => (
                <li key={n.id}>
                  <button className={n.read ? 'notif-item' : 'notif-item unread'} onClick={() => openItem(n)}>
                    <span className={`notif-icon type-${n.type}`} aria-hidden="true">{TYPE_ICONS[n.type] || '•'}</span>
                    <span className="notif-text">
                      <strong>{L(n.title)}</strong>
                      <span>{L(n.body)}</span>
                      <small className="ltr">{n.at}</small>
                    </span>
                    {!n.read && <span className="notif-dot" aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
