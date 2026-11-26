import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { STATIONS, fmtPrice } from '../data/seed';
import Reveal from '../components/Reveal';

// Charging stations (Egypt) — a directory of the Egyptian charging
// networks (Infinity, Revolta, Sha7en). Filters by city and charger type;
// each card's Directions button is a Google Maps SEARCH for the station
// name + area (no invented coordinates).
const STATUS_KEY = { available: 'stAvailable', busy: 'stBusy', maintenance: 'stMaintenance' };

export default function Charging() {
  const { t, lang } = useApp();
  const [city, setCity] = useState('all');
  const [type, setType] = useState('all');

  // Home-charging mini calculator state
  const [kmMonth, setKmMonth] = useState(1200);
  const [kwhPer100, setKwhPer100] = useState(18);
  const [homePrice, setHomePrice] = useState(2);
  const homeMonthly = Math.round((Number(kmMonth) / 100) * Number(kwhPer100) * Number(homePrice));

  const cities = useMemo(() => {
    const seen = new Map();
    STATIONS.forEach((s) => seen.set(s.cityKey, s.city));
    return [...seen.entries()];
  }, []);
  const types = useMemo(() => [...new Set(STATIONS.flatMap((s) => s.types))], []);

  const list = STATIONS.filter((s) =>
    (city === 'all' || s.cityKey === city) &&
    (type === 'all' || s.types.includes(type)));

  return (
    <div className="page">
      <h1>{t('charging')}</h1>
      <p className="muted">{t('stationsGuide')}</p>

      <div className="filters">
        <label>{t('cityF')}
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="all">{t('all')}</option>
            {cities.map(([key, c]) => <option key={key} value={key}>{c[lang]}</option>)}
          </select></label>
        <label>{t('chargerType')}
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">{t('all')}</option>
            {types.map((ty) => <option key={ty} value={ty}>{ty}</option>)}
          </select></label>
        <span className="muted">{list.length} {t('stationsCount')}</span>
      </div>

      {list.length === 0 ? <p className="empty">{t('empty')}</p> : (
        <div className="grid" key={`${city}|${type}`}>
          {list.map((s) => (
            <article className="station-card" key={s.id}>
              <div className="row-between">
                <strong>{s.name[lang]}</strong>
                <span className={`status-chip ${s.status}`}>{t(STATUS_KEY[s.status])}</span>
              </div>
              <span className="muted">{s.city[lang]} · {s.area[lang]}</span>
              <span className="muted">{t('operator')}: {s.operator}</span>
              <div className="tag-row">
                {s.types.map((ty) => <span className="tag" key={ty}>{ty}</span>)}
              </div>
              <span className="muted">{t('plugs')}: {s.plugs.join(' · ')}</span>
              <span>{t('pricePerKwh')}: <strong>{s.pricePerKwh}</strong> {t('egp')} / kWh</span>
              <div className="card-actions">
                <a
                  className="btn primary"
                  target="_blank" rel="noreferrer"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name.en} EV charging ${s.area.en}`)}`}
                >{t('directions')} ↗</a>
              </div>
            </article>
          ))}
        </div>
      )}

      <Reveal as="section">
        <h2>{t('homeCalcTitle')}</h2>
        <div className="filters home-calc">
          <label>{t('monthlyKm')}
            <input type="number" min="0" value={kmMonth} onChange={(e) => setKmMonth(e.target.value)} /></label>
          <label>{t('consumptionKwh')}
            <input type="number" min="1" value={kwhPer100} onChange={(e) => setKwhPer100(e.target.value)} /></label>
          <label>{t('homePriceKwh')}
            <input type="number" min="0" step="0.1" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} /></label>
          <div className="calc-out">
            <span>{t('monthlyCost')}</span>
            <strong>{fmtPrice(homeMonthly, lang)} {t('egp')}</strong>
          </div>
        </div>
        <p className="muted">{t('homeCalcNote')}</p>
      </Reveal>
    </div>
  );
}
