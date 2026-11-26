import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { STAGES } from '../data/seed';
import CarCard from '../components/CarCard';
import CarArt from '../components/CarArt';
import Showcase from '../components/Showcase';
import Reveal from '../components/Reveal';

// Home restyled to Malak's reference video (black/red luxury car site):
// giant metallic model word behind a red hero car inside a thin frame, a fan
// of five numbered spec panels, section titles with a red bar, a Brands/Types
// pill selector over a hairline brand grid, and a wide newsletter card.
export default function Home() {
  const { t, lang, cars, go, showToast, can } = useApp();
  const featured = cars.slice(0, 6);
  const tesla = cars.find((c) => c.flagship) || cars[0];
  const [selMode, setSelMode] = useState('brands');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const brands = useMemo(() => {
    const map = new Map();
    cars.forEach((c) => map.set(c.brand, (map.get(c.brand) || 0) + 1));
    return [...map.entries()];
  }, [cars]);

  const panels = [
    { n: '01', v: `${tesla.rangeKm}`, lab: `${t('range')} (${t('km')})` },
    { n: '02', v: `${tesla.batteryKwh} kWh`, lab: t('battery'), hot: true },
    { n: '03', v: tesla.charge.split('·')[1]?.trim() || tesla.charge, lab: t('charge') },
    { n: '04', v: `${tesla.year}`, lab: t('year') },
    { n: '05', v: 'SOH', lab: t('soh') },
  ];

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-stage">
          <div className="hero-word" aria-hidden="true">MODEL 3</div>
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-visual">
            <CarArt hue={358} />
          </div>
        </div>
        <h1>{t('heroTitle')}</h1>
        <p>{t('heroSub')}</p>
        <div className="hero-ctas">
          <button className="btn primary big" onClick={() => go('catalog')}>{t('heroCta')}</button>
          {can.sell
            ? <button className="btn glass big" onClick={() => go('sell')}>{t('heroCta2')}</button>
            : <button className="btn glass big" onClick={() => go('parts')}>{t('parts')}</button>}
        </div>
        <div className="hero-stats">
          <span><strong>{cars.length}</strong> {t('catalog')}</span>
          <span><strong>SOH</strong> {t('trust1T')}</span>
          <span><strong>7</strong> {t('stage')}</span>
        </div>
        <div className="spec-fan" aria-label={t('specs')}>
          {panels.map((p) => (
            <div key={p.n} className={p.hot ? 'spec-panel hot' : 'spec-panel'}>
              <span className="num">{p.n}</span>
              <span className="val ltr">{p.v}</span>
              <span className="lab">{p.lab}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Car showcase (curved rail) — right after the hero */}
      <Reveal as="section">
        <Showcase />
      </Reveal>

      <Reveal as="section">
        <div className="selector-head">
          <h2>{t('selectBy')}</h2>
          <div className="seg" role="tablist" aria-label={t('selectBy')}>
            <button className={selMode === 'brands' ? 'seg-btn active' : 'seg-btn'} onClick={() => setSelMode('brands')}>{t('brandsPill')}</button>
            <button className={selMode === 'types' ? 'seg-btn active' : 'seg-btn'} onClick={() => setSelMode('types')}>{t('typesPill')}</button>
          </div>
        </div>
        {selMode === 'brands' ? (
          <div className="brand-grid">
            {brands.map(([b, count]) => (
              <button key={b} className="brand-cell" onClick={() => go('catalog', { brand: b })}>
                <span className="bname">{b}</span>
                <span className="bcount">{count} {t('carsCount')}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="brand-grid">
            <button className="brand-cell" onClick={() => go('catalog', { cond: 'new' })}>
              <span className="bname">{t('newCars')}</span>
              <span className="bcount">{cars.filter((c) => c.condition === 'new').length} {t('carsCount')}</span>
            </button>
            <button className="brand-cell" onClick={() => go('catalog', { cond: 'used' })}>
              <span className="bname">{t('usedCars')}</span>
              <span className="bcount">{cars.filter((c) => c.condition === 'used').length} {t('carsCount')}</span>
            </button>
            <button className="brand-cell" onClick={() => go('tracking')}>
              <span className="bname">{t('tracking')}</span>
              <span className="bcount">7 {t('stage')}</span>
            </button>
            <button className="brand-cell" onClick={() => go('catalog')}>
              <span className="bname">{t('all')}</span>
              <span className="bcount">{cars.length} {t('carsCount')}</span>
            </button>
          </div>
        )}
      </Reveal>

      <Reveal as="section">
        <div className="section-head"><h2>{t('featured')}</h2>
          <button className="btn ghost" onClick={() => go('catalog')}>{t('catalog')} ←</button></div>
        <div className="grid">
          {featured.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </Reveal>

      <Reveal as="section">
        <h2>{t('trustTitle')}</h2>
        <div className="trust-grid">
          <div className="trust-card"><h3>🔋 {t('trust1T')}</h3><p>{t('trust1')}</p></div>
          <div className="trust-card"><h3>⬡ {t('trust2T')}</h3><p>{t('trust2')}</p></div>
          <div className="trust-card"><h3>◔ {t('trust3T')}</h3><p>{t('trust3')}</p></div>
        </div>
      </Reveal>

      <Reveal as="section">
        <h2>{t('howTitle')}</h2>
        <ol className="stage-strip">
          {STAGES.map((s, i) => (
            <li key={i}><span className="stage-dot">{i + 1}</span><StageName idx={i} /></li>
          ))}
        </ol>
        <button className="btn primary" onClick={() => go('tracking')}>{t('tracking')}</button>
      </Reveal>

      <Reveal as="section" className="news-card">
        <div>
          <h2>{t('newsTitle')}</h2>
          <p>{t('newsSub')}</p>
          {subscribed ? (
            <p><strong>{t('newsOk')}</strong></p>
          ) : (
            <form className="news-form" onSubmit={(e) => { e.preventDefault(); if (email.trim()) { setSubscribed(true); showToast(t('newsOk')); } }}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('newsPh')} aria-label={t('newsPh')} />
              <button className="news-send" type="submit" aria-label={t('submit')}>{lang === 'ar' ? '←' : '→'}</button>
            </form>
          )}
        </div>
        <div className="news-visual">
          <CarArt hue={tesla.hue} />
        </div>
      </Reveal>
    </div>
  );
}

function StageName({ idx }) {
  const { lang } = useApp();
  return <span>{STAGES[idx][lang]}</span>;
}
