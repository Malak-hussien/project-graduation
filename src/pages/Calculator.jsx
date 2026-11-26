import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { fmtPrice } from '../data/seed';

// Savings calculator (FR-CALC-01): results update instantly as inputs change.
// Assumptions (stated to the user in the defense): average EV consumption
// 17 kWh/100km; petrol cost uses the visitor's own current-car consumption.
export default function Calculator() {
  const { t, lang } = useApp();
  const [km, setKm] = useState(1200);
  const [petrol, setPetrol] = useState(13.5);
  const [elec, setElec] = useState(1.2);
  const [cons, setCons] = useState(8);

  const petrolMonthly = (km / 100) * cons * petrol;
  const elecMonthly = (km / 100) * 17 * elec;
  const yearlySave = (petrolMonthly - elecMonthly) * 12;

  return (
    <div className="page narrow">
      <h1>{t('calcTitle')}</h1>
      <div className="form">
        <label>{t('monthlyKm')}<input type="number" value={km} onChange={(e) => setKm(Number(e.target.value))} /></label>
        <label>{t('petrolPrice')}<input type="number" step="0.5" value={petrol} onChange={(e) => setPetrol(Number(e.target.value))} /></label>
        <label>{t('elecPrice')}<input type="number" step="0.1" value={elec} onChange={(e) => setElec(Number(e.target.value))} /></label>
        <label>{t('consumption')}<input type="number" step="0.5" value={cons} onChange={(e) => setCons(Number(e.target.value))} /></label>
      </div>
      <div className="kpi-grid">
        <div className="kpi"><strong>{fmtPrice(Math.round(petrolMonthly), lang)}</strong><span>{t('monthlyPetrol')} ({t('egp')})</span></div>
        <div className="kpi"><strong>{fmtPrice(Math.round(elecMonthly), lang)}</strong><span>{t('monthlyElec')} ({t('egp')})</span></div>
        <div className="kpi highlight"><strong>{fmtPrice(Math.round(yearlySave), lang)}</strong><span>{t('yearlySave')} ({t('egp')})</span></div>
      </div>
    </div>
  );
}
