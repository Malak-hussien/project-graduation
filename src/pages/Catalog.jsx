import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import CarCard from '../components/CarCard';
import { filterCars } from '../lib/filterCars';

// Catalog filtering runs through the SHARED filterCars() helper (also used
// by saved searches), so what a saved search counts is exactly what this
// page shows. The monthly-instalment filter uses the same convention as
// the cards: estimated monthly = price ÷ 49.
const MONTHLY_RANGES = ['', 10000, 15000, 20000, 25000, 30000, 40000, 60000];

// Small seeded RNG (mulberry32) for the SHUFFLE button: a Fisher–Yates
// shuffle driven by an incrementing seed, so each press produces a fresh
// random order of the visible results while staying deterministic for a
// given seed (no hydration-style flicker between renders).
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function ShuffleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polyline points="16 3 21 3 21 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="4" y1="20" x2="21" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="21 16 21 21 16 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="15" y1="15" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="4" y1="4" x2="9" y2="9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Catalog() {
  const { t, lang, cars, route, saveSearch, showToast } = useApp();
  const [q, setQ] = useState('');
  // Home's brand/type selector arrives here as route params (go('catalog', {brand} / {cond}))
  const [cond, setCond] = useState(route.params?.cond || 'all');
  const [brand, setBrand] = useState(route.params?.brand || 'all');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRange, setMinRange] = useState('');
  const [maxMonthly, setMaxMonthly] = useState('');
  const [sort, setSort] = useState('priceAsc');
  const [shuffleKey, setShuffleKey] = useState(0); // 0 = sorted; >0 = shuffled with that seed

  const brands = useMemo(() => [...new Set(cars.map((c) => c.brand))], [cars]);
  const criteria = { q, cond, brand, maxPrice, minRange, maxMonthly };

  const list = useMemo(() => {
    const out = filterCars(cars, criteria);
    if (shuffleKey > 0) {
      const arr = [...out];
      const rnd = mulberry32(shuffleKey * 1013904223);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }
    return [...out].sort((a, b) =>
      sort === 'priceAsc' ? a.price - b.price : sort === 'priceDesc' ? b.price - a.price : b.rangeKm - a.rangeKm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cars, q, cond, brand, maxPrice, minRange, maxMonthly, sort, shuffleKey]);

  const usedCount = cars.filter((c) => c.condition === 'used').length;
  const newCount = cars.filter((c) => c.condition === 'new').length;

  function onSaveSearch() {
    if (saveSearch({ ...criteria })) showToast(t('searchSaved'));
  }

  return (
    <div className="page">
      <h1>{t('catalog')}</h1>
      {/* Sylndr-style category cards: used / new with live counts and a photo */}
      <div className="cat-cards">
        <button className={cond === 'used' ? 'cat-card active' : 'cat-card'} onClick={() => setCond(cond === 'used' ? 'all' : 'used')}>
          <span>
            <h3>{t('usedCars')}</h3>
            <p>{usedCount} {t('carsCount')}</p>
          </span>
          <img src="/cars/tesla-model3-used.jpg" alt={t('usedCars')} />
        </button>
        <button className={cond === 'new' ? 'cat-card active' : 'cat-card'} onClick={() => setCond(cond === 'new' ? 'all' : 'new')}>
          <span>
            <h3>{t('newCars')} <span className="cat-new-tag">{t('newTag')}</span></h3>
            <p>{newCount} {t('carsCount')}</p>
          </span>
          <img src="/cars/tesla-model3-new.jpg" alt={t('newCars')} />
        </button>
      </div>
      <div className="filters">
        <input className="grow" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search')} />
        <div className="seg">
          {[['all', 'all'], ['new', 'newCars'], ['used', 'usedCars']].map(([v, k]) => (
            <button key={v} className={cond === v ? 'seg-btn active' : 'seg-btn'} onClick={() => setCond(v)}>{t(k)}</button>
          ))}
        </div>
        <label>{t('brandF')}
          <select value={brand} onChange={(e) => setBrand(e.target.value)}>
            <option value="all">{t('all')}</option>
            {brands.map((b) => <option key={b} value={b}>{b}</option>)}
          </select></label>
        <label>{t('maxPrice')}
          <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="3000000" /></label>
        <label>{t('maxMonthly')} ({t('estMonthly')})
          <select value={maxMonthly} onChange={(e) => setMaxMonthly(e.target.value)}>
            {MONTHLY_RANGES.map((v) => (
              <option key={v || 'any'} value={v}>
                {v === '' ? t('all') : `≤ ${v.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-EG')} ${t('egp')}`}
              </option>
            ))}
          </select></label>
        <label>{t('minRange')}
          <input type="number" value={minRange} onChange={(e) => setMinRange(e.target.value)} placeholder="400" /></label>
        <label>{t('sort')}
          <select value={sort} onChange={(e) => { setSort(e.target.value); setShuffleKey(0); }}>
            <option value="priceAsc">{t('sortPriceAsc')}</option>
            <option value="priceDesc">{t('sortPriceDesc')}</option>
            <option value="range">{t('sortRange')}</option>
          </select></label>
        <button className="btn ghost save-search-btn" onClick={onSaveSearch}>⌕ {t('saveSearch')}</button>
        <button className="btn ghost shuffle-btn" onClick={() => setShuffleKey((k) => k + 1)}>
          <ShuffleIcon /> {t('shuffle')}
        </button>
      </div>

      {list.length === 0 ? <p className="empty">{t('empty')}</p> : (
        // key changes with the filters (and with every shuffle press), so
        // the results grid re-mounts and the cards animate in (staggered)
        // on every filter change and every shuffle
        <div className="grid" key={`${cond}|${brand}|${sort}|${maxPrice}|${minRange}|${maxMonthly}|${q}|sh${shuffleKey}`}>
          {list.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      )}
    </div>
  );
}
