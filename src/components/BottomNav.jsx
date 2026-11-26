import { useApp } from '../context/AppContext';

// Mobile bottom navigation — five items, labels kept short in Arabic so
// nothing wraps, active item clearly highlighted. The middle slot follows
// the account: seller/dealer accounts get Sell, everyone else gets Spare
// Parts (both pages are also in the header nav).
export default function BottomNav() {
  // Bottom nav is TAB-style (goTab): each item is a root and resets the
  // Back history — see AppContext.
  const { t, route, goTab, can } = useApp();
  const ITEMS = [
    ['home', 'home', '⌂'],
    ['catalog', 'catalog', '▦'],
    can.sell ? ['sell', 'sell', '＋'] : ['parts', 'parts', '⚙'],
    ['tracking', 'tracking', '◔'],
    ['profile', 'profile', '◉'],
  ];
  return (
    <nav className="bottom-nav" aria-label="mobile">
      {ITEMS.map(([name, key, icon]) => (
        <button key={name} className={route.name === name ? 'bn-item active' : 'bn-item'} onClick={() => goTab(name)}>
          <span className="bn-icon" aria-hidden="true">{icon}</span>
          <span className="bn-label">{t(key)}</span>
        </button>
      ))}
    </nav>
  );
}
