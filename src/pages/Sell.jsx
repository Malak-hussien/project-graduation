import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { CARS, fmtPrice } from '../data/seed';

// Sell flow (FR-MKT + FR-PRC): a multi-step form with the smart price
// estimator INSIDE it. Pricing logic (explainable):
// take the average asking price of comparable used cars (same brand), then
// adjust: +/− for SOH vs the comparables' average SOH, − for higher mileage,
// + for a newer year. The result is a low–expected–high RANGE, always shown
// with the "guidance, not a guaranteed price" disclaimer (FR-PRC-04).
// With too few comparables the estimate is WITHHELD (FR-PRC-05).
export function estimatePrice({ brand, year, mileageKm, soh }, pool) {
  const comps = pool.filter((c) => c.condition === 'used' && c.brand === brand && c.soh);
  if (comps.length < 2) return { ok: false, comparables: comps.length };
  const avgPrice = comps.reduce((s, c) => s + c.price, 0) / comps.length;
  const avgSoh = comps.reduce((s, c) => s + c.soh.value, 0) / comps.length;
  const avgMiles = comps.reduce((s, c) => s + c.mileageKm, 0) / comps.length;
  const avgYear = comps.reduce((s, c) => s + c.year, 0) / comps.length;
  let expected = avgPrice;
  expected *= 1 + (soh - avgSoh) * 0.008;              // each SOH point ≈ 0.8%
  expected *= 1 - Math.max(-0.15, Math.min(0.15, (mileageKm - avgMiles) / 10000 * 0.02));
  expected *= 1 + (year - avgYear) * 0.03;              // each year ≈ 3%
  expected = Math.round(expected / 5000) * 5000;
  return { ok: true, comparables: comps.length, low: Math.round(expected * 0.92 / 5000) * 5000, expected, high: Math.round(expected * 1.08 / 5000) * 5000 };
}

export default function Sell() {
  const { t, lang, submitListing, myListings, go, goTab, showToast, can } = useApp();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [f, setF] = useState({
    brand: 'Tesla', name: 'Model 3', year: 2022, mileageKm: 50000,
    soh: 85, sohSource: 'center', vin: '', price: '',
  });
  const brands = [...new Set(CARS.map((c) => c.brand))];
  const est = useMemo(() => estimatePrice(f, CARS), [f.brand, f.year, f.mileageKm, f.soh]); // eslint-disable-line

  function submit() {
    const vin = f.vin.trim().toUpperCase();
    if (!vin) { setError(lang === 'ar' ? 'رقم الشاسيه VIN إجباري.' : 'VIN is required.'); return; }
    // VIN uniqueness — a car can only be listed once (Edge case B1).
    const dup = CARS.some((c) => c.vin === vin) || myListings.some((l) => l.vin === vin);
    if (dup) { setError(t('vinDup')); return; }
    const listing = {
      id: `mine-${Date.now()}`, brand: f.brand, name: `${f.brand} ${f.name}`,
      price: Number(f.price) || est.expected || 0, rangeKm: 420, batteryKwh: 60, charge: 'CCS2',
      year: Number(f.year), mileageKm: Number(f.mileageKm), hue: 210, vin,
      soh: { value: Number(f.soh), source: { ar: f.sohSource === 'center' ? 'مقاسة في مركز صيانة معتمد' : 'تصريح بائع', en: f.sohSource === 'center' ? 'Measured at a listed maintenance center' : 'Seller declared' }, date: '2026-11-19' },
      seller: { ar: 'أنت — بائع فردي', en: 'You — individual seller' },
      desc: { ar: 'إعلان جديد من البائع.', en: 'New seller listing.' },
      status: 'review', dealerIds: [], centerIds: [],
    };
    submitListing(listing); // also fires the "listing received" notification
    setDone(true);
    showToast(t('inReview'));
  }

  // PERMISSION: publishing belongs to seller/dealer accounts. Every entry
  // point (header, bottom nav, hero) already offers Sell only to those
  // accounts; if another account somehow lands here, return Home quietly.
  const canSell = can.sell;
  useEffect(() => { if (!canSell) goTab('home'); }, [canSell, goTab]);
  if (!canSell) return null;

  if (done) {
    return <div className="page narrow"><div className="success-card"><h1>✓</h1><p>{t('inReview')}</p>
      <button className="btn primary" onClick={() => go('profile')}>{t('myListings')}</button></div></div>;
  }


  return (
    <div className="page narrow">
      <h1>{t('sellTitle')}</h1>
      <p className="muted">{t('step')} {step} / 3</p>
      <div className="form">
        {step === 1 && <>
          <label>{t('brandF')}<select value={f.brand} onChange={(e) => setF({ ...f, brand: e.target.value })}>
            {brands.map((b) => <option key={b}>{b}</option>)}</select></label>
          <label>{t('model')}<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
          <label>{t('year')}<input type="number" value={f.year} onChange={(e) => setF({ ...f, year: e.target.value })} /></label>
          <label>{t('mileage')} ({t('km')})<input type="number" value={f.mileageKm} onChange={(e) => setF({ ...f, mileageKm: e.target.value })} /></label>
        </>}
        {step === 2 && <>
          <label>{t('soh')} %<input type="number" min="1" max="100" value={f.soh} onChange={(e) => setF({ ...f, soh: e.target.value })} /></label>
          <label>{t('sohSource')}<select value={f.sohSource} onChange={(e) => setF({ ...f, sohSource: e.target.value })}>
            <option value="center">{lang === 'ar' ? 'مقاسة في مركز معتمد' : 'Measured at a listed center'}</option>
            <option value="seller">{lang === 'ar' ? 'تصريح بائع' : 'Seller declared'}</option>
          </select></label>
          <label>{t('vin')}<input value={f.vin} onChange={(e) => setF({ ...f, vin: e.target.value })} placeholder="5YJ3E1EA…" /></label>
        </>}
        {step === 3 && <>
          <div className="estimate-box">
            <h3>{t('estimate')}</h3>
            {est.ok ? <>
              <div className="est-row">
                <span>{t('estLow')}<strong>{fmtPrice(est.low, lang)}</strong></span>
                <span className="est-main">{t('estExp')}<strong>{fmtPrice(est.expected, lang)}</strong></span>
                <span>{t('estHigh')}<strong>{fmtPrice(est.high, lang)}</strong></span>
              </div>
              <p className="muted">{est.comparables} {t('comparables')}</p>
            </> : <p className="error">{t('notEnough')}</p>}
            <p className="prelim">{t('estNote')}</p>
          </div>
          <label>{lang === 'ar' ? 'سعرك المطلوب' : 'Your asking price'} ({t('egp')})
            <input type="number" value={f.price} placeholder={est.ok ? String(est.expected) : ''}
              onChange={(e) => setF({ ...f, price: e.target.value })} /></label>
        </>}
        {error && <p className="error">{error}</p>}
        <div className="card-actions">
          {step > 1 && <button className="btn ghost" onClick={() => setStep(step - 1)}>{t('back')}</button>}
          {step < 3 && <button className="btn primary" onClick={() => setStep(step + 1)}>{t('next')}</button>}
          {step === 3 && <button className="btn primary" onClick={submit}>{t('publish')}</button>}
        </div>
      </div>
    </div>
  );
}
