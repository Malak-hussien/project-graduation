import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CENTERS, DEALERS, STAGES, fmtPrice } from '../data/seed';
import CarCard from '../components/CarCard';
import ExtraWorkForm from '../components/ExtraWorkForm';

// Switchable role dashboards — one workspace per role so the whole system
// can be walked through in the defense without separate logins (demo
// approach). The switcher sets the ACTING ROLE in AppContext, and that role
// is the permission source for the WHOLE app (see `can` there): each panel
// below is a different workspace with its own "My tasks" block and its own
// actions, and the same gating follows you to Tracking, Sell and beyond.
// In production each account would only ever hold its own role (NFR-05).
export default function Dashboards() {
  const { t, lang, role, setRole } = useApp();
  const roles = [['buyer', 'buyer'], ['seller', 'sellerRole'], ['dealer', 'dealerRole'], ['center', 'centerRole'], ['admin', 'admin']];

  return (
    <div className="page">
      <h1>{t('dashboards')}</h1>
      <div className="seg wrap">
        {roles.map(([r, k]) => (
          <button key={r} className={role === r ? 'seg-btn active' : 'seg-btn'} onClick={() => setRole(r)}>
            {t('role')}: {t(k)}
          </button>
        ))}
      </div>
      <p className="perm-note">🔑 {t('roleHint')}</p>
      {role === 'buyer' && <BuyerDash />}
      {role === 'seller' && <SellerDash />}
      {role === 'dealer' && <DealerDash />}
      {role === 'center' && <CenterDash />}
      {role === 'admin' && <AdminDash />}
    </div>
  );
}

// "My tasks" block — every role panel opens with its OWN task list, driven
// by live app state. Counts are always shown (0 included); when nothing is
// waiting on this role, an explicit "all clear" line says so instead of the
// block quietly disappearing — five roles, five visibly different lists.
function TasksBlock({ items }) {
  const { t } = useApp();
  const pending = items.filter((i) => i.alert).reduce((s, i) => s + (i.count || 0), 0);
  return (
    <section className="tasks-block">
      <h2>{t('myTasks')}</h2>
      {items.map((item, i) => (
        <div className="task-row" key={i}>
          <span className="task-label">{item.label}</span>
          {typeof item.count === 'number' && (
            <span className={item.alert && item.count > 0 ? 'chip warn-chip' : 'chip'}>{item.count}</span>
          )}
          {item.action && (
            <button className="btn ghost small" onClick={item.action.onClick}>{item.action.label}</button>
          )}
        </div>
      ))}
      {pending === 0 && <p className="muted all-clear">✓ {t('allClear')}</p>}
    </section>
  );
}

function BuyerDash() {
  const { t, lang, bookings, jobs, cars, favs, go, user, savedSearches } = useApp();
  const favCars = cars.filter((c) => favs.includes(c.id));
  const ownedIds = user?.ownedCarIds || [];
  const pendingMine = jobs.filter((j) => j.extraWork?.status === 'pending' && ownedIds.includes(j.carId)).length;
  return <>
    <TasksBlock items={[
      { label: t('taskPendingApprovals'), count: pendingMine, alert: true, action: { label: t('openFeature'), onClick: () => go('tracking') } },
      { label: t('taskFollowBookings'), count: bookings.length, action: { label: t('openFeature'), onClick: () => go('profile') } },
      { label: t('savedSearches'), count: savedSearches.length, action: { label: t('openFeature'), onClick: () => go('profile') } },
      { label: t('favorites'), count: favs.length, action: { label: t('openFeature'), onClick: () => go('favorites') } },
    ]} />
    <h2>{t('myGarage')}</h2>
    <h3>{t('myBookings')}</h3>
    {bookings.length === 0 ? <p className="empty">{t('noBookings')}</p> :
      bookings.map((b) => <div className="row-card" key={b.id}><span className="ltr">{b.ref}</span><span>{b.type === 'test' ? t('bookTest') : t('bookService')}</span><span className="chip">{b.status === 'new' ? t('statusNew') : t('statusContacted')}</span></div>)}
    <h3>{t('tracking')}</h3>
    {jobs.map((j) => <div className="row-card" key={j.id}><span>{j.id}</span><span>{t('stage')}: {STAGES[j.stage][lang]}</span>
      <button className="btn ghost small" onClick={() => go('tracking')}>{t('details')}</button></div>)}
    {favCars.length > 0 && <><h3>{t('fav')}</h3><div className="grid">{favCars.map((c) => <CarCard key={c.id} car={c} />)}</div></>}
  </>;
}

function SellerDash() {
  const { t, lang, myListings, go } = useApp();
  const byStatus = (s) => myListings.filter((l) => l.status === s).length;
  return <>
    <TasksBlock items={[
      { label: t('taskNewListing'), action: { label: t('publish'), onClick: () => go('sell') } },
      { label: t('listingReview'), count: byStatus('review'), alert: true },
      { label: t('listingLive'), count: byStatus('live') },
      { label: t('listingRejected'), count: byStatus('rejected'), alert: true },
      { label: t('taskPriceEstimate'), action: { label: t('openFeature'), onClick: () => go('sell') } },
    ]} />
    <h2>{t('myListings')}</h2>
    {myListings.length === 0 ? <p className="empty">{t('noBookings')}</p> :
      myListings.map((l) => <div className="row-card" key={l.id}><span>{l.name}</span><span>{fmtPrice(l.price, lang)}</span>
        <span className="chip">{l.status === 'review' ? t('inReview') : l.status}</span></div>)}
  </>;
}

function DealerDash() {
  const { t, bookings, cars, reviews, go, confirmBooking, showToast } = useApp();
  const list = bookings.filter((b) => b.type === 'test');
  const newLeads = list.filter((b) => b.status === 'new').length;
  const inventory = cars.filter((c) => (c.dealerIds || []).length > 0).length;
  const reviewCount = DEALERS.reduce((s, d) => s + (reviews[d.id]?.length || 0), 0);
  return <>
    <TasksBlock items={[
      { label: t('taskNewLeads'), count: newLeads, alert: true },
      { label: t('taskInventory'), count: inventory, action: { label: t('openFeature'), onClick: () => go('catalog') } },
      { label: t('taskMyReviews'), count: reviewCount, action: { label: t('openFeature'), onClick: () => go('partners') } },
    ]} />
    <h2>{t('requests')} — {t('bookTest')}</h2>
    {list.length === 0 ? <p className="empty">{t('noBookings')}</p> :
      list.map((b) => (
        <div className="row-card" key={b.id}>
          <span className="ltr">{b.ref}</span><span>{b.name} · {b.phone}</span>
          <span className="chip">{b.status === 'new' ? t('statusNew') : t('statusContacted')}</span>
          {b.status === 'new' && (
            <button className="btn primary small" onClick={() => { confirmBooking(b.id); showToast(t('statusContacted')); }}>
              {t('confirmLead')}
            </button>
          )}
        </div>
      ))}
  </>;
}

function CenterDash() {
  const { t, lang, jobs, bookings, advanceJob, setJobWaiting } = useApp();
  const newService = bookings.filter((b) => b.type === 'service' && b.status === 'new').length;
  const toAdvance = jobs.filter((j) => j.stage < 6).length;
  const waiting = jobs.filter((j) => j.subStatus === 'parts').length;
  const awaitingOwner = jobs.filter((j) => j.extraWork?.status === 'pending').length;
  return <>
    <TasksBlock items={[
      { label: t('taskServiceBookings'), count: newService, alert: true },
      { label: t('taskJobsToAdvance'), count: toAdvance, alert: true },
      { label: t('waitingParts'), count: waiting, alert: true },
      { label: t('taskExtraAwaiting'), count: awaitingOwner, alert: true },
    ]} />
    <h2>{t('jobs')}</h2>
    {jobs.map((j) => {
      const center = CENTERS.find((c) => c.id === j.centerId);
      return (
        <div className="row-card col" key={j.id}>
          <div className="row-between"><span>{j.id} · {center?.name[lang]}</span>
            <span className="chip">{STAGES[j.stage][lang]}{j.subStatus === 'parts' ? ` · ${t('waitingParts')}` : ''}</span></div>
          <div className="card-actions">
            {j.stage < 6 && <button className="btn primary small" onClick={() => advanceJob(j.id)}>{t('advance')}</button>}
            {j.stage < 6 && (j.subStatus === 'parts'
              ? <button className="btn ghost small" onClick={() => setJobWaiting(j.id, false)}>{t('clearWaiting')}</button>
              : <button className="btn ghost small" onClick={() => setJobWaiting(j.id, true)}>{t('setWaiting')}</button>)}
          </div>
          <ExtraWorkForm job={j} />
        </div>
      );
    })}
  </>;
}

function AdminDash() {
  const { t, myListings, bookings, jobs, cars, userCount, approveListing, rejectListing, resetDemoData } = useApp();
  const [confirming, setConfirming] = useState(false);
  const inReview = myListings.filter((l) => l.status === 'review');
  return <>
    <TasksBlock items={[
      { label: t('approvals'), count: inReview.length, alert: true },
      { label: t('taskPlatformUsers'), count: userCount },
      { label: t('kpiCars'), count: cars.length },
      { label: t('kpiBookings'), count: bookings.length },
      { label: t('kpiJobs'), count: jobs.filter((j) => j.stage < 6).length },
      { label: t('resetDemo'), action: { label: t('openFeature'), onClick: () => document.getElementById('admin-reset')?.scrollIntoView({ behavior: 'smooth' }) } },
    ]} />
    <div className="kpi-grid">
      <div className="kpi"><strong>{inReview.length}</strong><span>{t('kpiListings')}</span></div>
      <div className="kpi"><strong>{bookings.length}</strong><span>{t('kpiBookings')}</span></div>
      <div className="kpi"><strong>{jobs.filter((j) => j.stage < 6).length}</strong><span>{t('kpiJobs')}</span></div>
      <div className="kpi"><strong>{cars.length}</strong><span>{t('kpiCars')}</span></div>
    </div>
    <h2>{t('approvals')}</h2>
    {inReview.length === 0 ? <p className="empty">—</p> :
      inReview.map((l) => (
        <div className="row-card" key={l.id}><span>{l.name} · {l.vin}</span>
          <span className="card-actions">
            <button className="btn primary small" onClick={() => approveListing(l.id)}>{t('approve')}</button>
            <button className="btn ghost small" onClick={() => rejectListing(l.id)}>{t('reject')}</button>
          </span></div>
      ))}

    <h2>{t('resetDemo')}</h2>
    <div className="row-card col" id="admin-reset">
      <p className="muted">{t('resetDemoNote')}</p>
      {!confirming ? (
        <div className="card-actions">
          <button className="btn ghost danger" onClick={() => setConfirming(true)}>{t('resetDemo')}</button>
        </div>
      ) : (
        <div className="card-actions">
          <span><strong>{t('resetDemoQ')}</strong></span>
          <button className="btn primary" onClick={resetDemoData}>{t('resetConfirm')}</button>
          <button className="btn ghost" onClick={() => setConfirming(false)}>{t('resetCancel')}</button>
        </div>
      )}
    </div>
  </>;
}
