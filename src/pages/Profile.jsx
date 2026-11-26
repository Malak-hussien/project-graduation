import { useApp } from '../context/AppContext';
import { STAGES, fmtPrice, sohClass } from '../data/seed';
import { filterCars } from '../lib/filterCars';
import Reveal from '../components/Reveal';

// Human-readable summary of a saved search's criteria, in the UI language.
function criteriaSummary(c, { t, lang }) {
  const parts = [];
  if (c.cond && c.cond !== 'all') parts.push(t(c.cond === 'new' ? 'newCars' : 'usedCars'));
  if (c.brand && c.brand !== 'all') parts.push(c.brand);
  if (c.q) parts.push(`“${c.q}”`);
  if (c.maxPrice) parts.push(`${t('maxPrice')}: ${fmtPrice(Number(c.maxPrice), lang)} ${t('egp')}`);
  if (c.maxMonthly) parts.push(`${t('maxMonthly')}: ${fmtPrice(Number(c.maxMonthly), lang)} ${t('egp')}`);
  if (c.minRange) parts.push(`${t('minRange')}: ${c.minRange} ${t('km')}`);
  return parts.length ? parts.join(' · ') : t('criteriaAll');
}

// Profile page: everything that belongs to the signed-in account in one
// place — identity (with the account's role badge and, for verified
// accounts, a verified badge), quick stats computed from live app state,
// my cars with their EV Passport summary, bookings, listings, settings and
// logout. Role work also lives here, inline: the admin account finds its
// listing-approval queue, a dealer account its incoming test-drive
// requests, and a seller account manages (and deletes) its own listings.
// Cars and jobs resolve against the account's ownedCarIds, so the buyer
// account's profile is fully populated from the first sign-in.
const ROLE_KEYS = { buyer: 'buyer', seller: 'sellerRole', dealer: 'dealerRole', center: 'centerRole', admin: 'admin' };
const LISTING_STATUS = { review: 'listingReview', live: 'listingLive', rejected: 'listingRejected' };

function initials(name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'EV';
}

export default function Profile() {
  const {
    t, lang, L, user, logout, cars, jobs, bookings, myListings, favs,
    go, setLang, setTheme, theme, savedSearches, deleteSearch, can,
    approveListing, rejectListing, deleteListing, askConfirm, confirmBooking,
  } = useApp();
  if (!user) return null; // App gates on login; this is just a safety net.

  const ownedCars = cars.filter((c) => (user.ownedCarIds || []).includes(c.id));
  const myJobs = jobs.filter((j) => (user.ownedCarIds || []).includes(j.carId));
  const completed = myJobs.filter((j) => j.stage === 6);
  const roles = user.roles && user.roles.length ? user.roles : [user.role];
  // This account's own listings (listings carry their owner's id; older
  // ones without it are treated as the current account's for display).
  const ownListings = myListings.filter((l) => !l.ownerId || l.ownerId === user.id);
  // Admin: the approval queue is every listing still waiting in review.
  const pendingListings = myListings.filter((l) => l.status === 'review');
  // Dealer: incoming test-drive requests.
  const testLeads = bookings.filter((b) => b.type === 'test');

  return (
    <div className="page">
      <h1>{t('profile')}</h1>

      <div className="profile-head">
        <span className="avatar big" aria-hidden="true">{initials(L(user.name))}</span>
        <div className="profile-id">
          <strong className="profile-name">{L(user.name)}</strong>
          <span className="muted ltr">{user.email}</span>
          <span className="muted ltr">{user.phone}</span>
          <span className="profile-badges">
            {roles.map((r) => <span key={r} className="role-badge">{t(ROLE_KEYS[r] || 'buyer')}</span>)}
            {user.verified && <span className="role-badge verified">✓ {t('verifiedBadge')}</span>}
            <span className="muted">{t('memberSince')}: {user.memberSince}</span>
          </span>
        </div>
        <button className="btn ghost logout-btn" onClick={logout}>{t('logout')}</button>
      </div>

      <div className="kpi-grid">
        <div className="kpi"><strong>{ownedCars.length}</strong><span>{t('myCars')}</span></div>
        <div className="kpi"><strong>{bookings.length}</strong><span>{t('myBookings')}</span></div>
        <div className="kpi"><strong>{ownListings.length}</strong><span>{t('myListings')}</span></div>
        <div className="kpi"><strong>{completed.length}</strong><span>{t('completedJobs')}</span></div>
        <button className="kpi stat-link" onClick={() => go('favorites')}>
          <strong>♥ {favs.length}</strong><span>{t('favorites')} — {t('viewAll')}</span>
        </button>
      </div>

      {can.approveListings && (
        <Reveal as="section">
          <h2>{t('approvals')}</h2>
          {pendingListings.length === 0 ? <p className="empty">{t('approvalsEmpty')}</p> :
            pendingListings.map((l) => (
              <div className="row-card" key={l.id}>
                <span className="grow-text">{l.name} · {fmtPrice(l.price, lang)} {t('egp')}</span>
                <button className="btn primary small" onClick={() => approveListing(l.id)}>{t('approve')}</button>
                <button
                  className="btn ghost small danger"
                  onClick={() => askConfirm({
                    title: t('confirmRejectTitle'),
                    body: `${l.name} — ${t('confirmRejectBody')}`,
                    onConfirm: () => rejectListing(l.id),
                  })}
                >
                  {t('reject')}
                </button>
              </div>
            ))}
        </Reveal>
      )}

      {can.confirmLeads && (
        <Reveal as="section">
          <h2>{t('myLeads')}</h2>
          {testLeads.length === 0 ? <p className="empty">{t('noBookings')}</p> :
            testLeads.map((b) => (
              <div className="row-card" key={b.id}>
                <span className="ltr">{b.ref}</span>
                <span className="grow-text">{b.name} · {b.date} {b.time}</span>
                <span className="chip">{b.status === 'new' ? t('statusNew') : t('statusContacted')}</span>
                {b.status === 'new' && (
                  <button className="btn primary small" onClick={() => confirmBooking(b.id)}>{t('confirmLead')}</button>
                )}
              </div>
            ))}
        </Reveal>
      )}

      <Reveal as="section">
        <h2>{t('myCars')}</h2>
        {ownedCars.length === 0 ? (
          <div className="empty-state">
            <p>{t('noCars')}</p>
            <button className="btn primary" onClick={() => go('catalog')}>{t('heroCta')}</button>
          </div>
        ) : ownedCars.map((car) => (
          <div className="row-card col" key={car.id}>
            <div className="row-between">
              <strong>{car.name} · {car.year}</strong>
              {car.soh && <span className={`soh-chip ${sohClass(car.soh.value)}`}>SOH {car.soh.value}%</span>}
            </div>
            <div className="card-actions">
              <button className="btn ghost small" onClick={() => go('detail', { id: car.id })}>{t('details')}</button>
              <button className="btn primary small" onClick={() => go('tracking')}>{t('passportLink')}</button>
            </div>
          </div>
        ))}
      </Reveal>

      <Reveal as="section">
        <h2>{t('passport')}</h2>
        {ownedCars.length === 0 ? <p className="empty">{t('noCars')}</p> : ownedCars.map((car) => {
          const carJobs = jobs.filter((j) => j.carId === car.id);
          return (
            <div className="row-card col" key={car.id}>
              <strong>{car.name}</strong>
              {car.soh && (
                <p className="muted">{t('sohRecords')}: {car.soh.value}% · {car.soh.source[lang]} · {car.soh.date}</p>
              )}
              {carJobs.length === 0 ? <p className="muted">{t('jobsForCar')}: —</p> : carJobs.map((j) => (
                <p key={j.id} className="passport-line">
                  <span>{j.id} — {t('stage')}: {STAGES[j.stage][lang]}</span>
                  {j.report && <span className="chip">🧾 {t('report')}</span>}
                </p>
              ))}
            </div>
          );
        })}
      </Reveal>

      <Reveal as="section">
        <h2>{t('myBookings')}</h2>
        {bookings.length === 0 ? <p className="empty">{t('noBookings')}</p> :
          bookings.map((b) => (
            <div className="row-card" key={b.id}>
              <span className="ltr">{b.ref}</span>
              <span>{b.type === 'test' ? t('bookTest') : t('bookService')}</span>
              <span className="chip">{b.status === 'new' ? t('statusNew') : t('statusContacted')}</span>
            </div>
          ))}
      </Reveal>

      <Reveal as="section">
        <h2>{t('myListings')}</h2>
        {ownListings.length === 0 ? (
          <div className="empty-state">
            <p>{t('noListings')}</p>
            {can.sell && <button className="btn primary" onClick={() => go('sell')}>{t('sell')}</button>}
          </div>
        ) : ownListings.map((l) => (
          <div className="row-card" key={l.id}>
            <span className="grow-text">{l.name}</span>
            <span>{fmtPrice(l.price, lang)} {t('egp')}</span>
            <span className="chip">{t(LISTING_STATUS[l.status] || 'listingReview')}</span>
            <button
              className="btn ghost small danger"
              onClick={() => askConfirm({
                title: t('confirmTitle'),
                body: `${l.name} — ${t('confirmListingBody')}`,
                onConfirm: () => deleteListing(l.id),
              })}
            >
              {t('deleteBtn')}
            </button>
          </div>
        ))}
      </Reveal>

      <Reveal as="section">
        <h2>{t('savedSearches')}</h2>
        {savedSearches.length === 0 ? (
          <div className="empty-state">
            <p>{t('noSavedSearches')}</p>
            <button className="btn primary" onClick={() => go('catalog')}>{t('catalog')}</button>
          </div>
        ) : savedSearches.map((s) => {
          const count = filterCars(cars, s.criteria).length;
          return (
            <div className="row-card" key={s.id}>
              <span className="grow-text">{criteriaSummary(s.criteria, { t, lang })}</span>
              <span className="chip">{count} {t('matchesNow')}</span>
              <button className="btn ghost small" onClick={() => go('catalog')}>{t('openFeature')}</button>
              <button className="btn ghost small danger" onClick={() => deleteSearch(s.id)}>{t('deleteItem')}</button>
            </div>
          );
        })}
      </Reveal>

      <Reveal as="section">
        <h2>{t('settings')}</h2>
        <div className="row-card">
          <span>{t('language')}</span>
          <button className="chip-btn" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}>{t('langName')}</button>
        </div>
        <div className="row-card">
          <span>{t('theme')}</span>
          <button className="chip-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? `☀ ${t('light')}` : `☾ ${t('dark')}`}
          </button>
        </div>
        <button className="btn ghost logout-btn wide" onClick={logout}>{t('logout')}</button>
      </Reveal>
    </div>
  );
}
