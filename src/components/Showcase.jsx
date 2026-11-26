import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { fmtPrice } from '../data/seed';
import CarPhoto from './CarPhoto';

// ─────────────────────────────────────────────────────────────────────────────
// Home car SHOWCASE — adapted from the presentation reference Malak shared
// (a "Websites in 2026" product-carousel demo): a warm-cream studio stage
// (near-black studio stage in the dark theme), a huge bold model name with
// the price small right beneath it, tiny grey spec labels, ONE accent pill
// CTA — and the carousel mechanics rebuilt for cars with flat photos and
// CSS transforms only:
//
//  • CURVED RAIL — five cars on an implied arc; the centre car is largest
//    and sharp, neighbours are progressively smaller, dimmed and blurred.
//    Hovering/tapping a side car spotlights it; clicking the spotlighted
//    centre car (or the CTA) opens its Detail page. Arrows + a minimal
//    "01 / 09" counter cycle the spotlight through every car.
//  • SHUFFLE lives in the Catalog (a button that re-sorts results randomly).
//  • AUTOPLAY — the showcase moves on its own (the owner asked for motion
//    "without me pressing anything"): the rail spotlight advances every
//    ~3s. Any interaction (hover, touch, arrows, keyboard focus) pauses
//    it; it resumes ~4s after the last interaction. It also pauses while
//    the browser tab is hidden or the showcase is off-screen, and it is
//    fully OFF when the user prefers reduced motion. There is no on/off
//    button (owner decision): the motion is simply automatic.
// ─────────────────────────────────────────────────────────────────────────────

const RAIL_OFFS = [-2, -1, 0, 1, 2];

// ── Autoplay tuning ────────────────────────────────────────────────────────
const RAIL_AUTO_MS = 3000;    // rail: the spotlight advances every ~3s
const RESUME_MS = 4000;       // autoplay resumes ~4s after the last interaction

function Chevron({ dir }) {
  // Drawn pointing left (prev) / right (next); CSS flips the glyph in RTL
  // so the arrows always point "back/forward" for the reading direction.
  return (
    <svg className="sc-flip" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Minimal "← 01 / 09 →" paginator, shared with the Detail hero strip.
export function CarPager({ index, total, onPrev, onNext }) {
  const { t } = useApp();
  const pad = (x) => String(x).padStart(2, '0');
  return (
    <div className="sc-pager">
      <button type="button" className="sc-arrow" onClick={onPrev} aria-label={t('prevCar')}><Chevron dir="prev" /></button>
      <span className="sc-count ltr">{pad(index + 1)} / {pad(total)}</span>
      <button type="button" className="sc-arrow" onClick={onNext} aria-label={t('nextCar')}><Chevron dir="next" /></button>
    </div>
  );
}

// The spotlighted car's name / price / spec labels / one accent CTA —
// re-keyed by car id at the call site so it animates in on every change.
function SpotInfo({ car }) {
  const { t, lang, go } = useApp();
  return (
    <div className="show-info">
      <h3 className="show-name">{car.name}</h3>
      <p className="show-price">
        {car.condition === 'new' && <>{t('from')} </>}
        {fmtPrice(car.price, lang)} {t('egp')}
      </p>
      <div className="show-specs">
        <div className="show-spec"><span className="k">{t('range')}</span><span className="v">{car.rangeKm} {t('km')}</span></div>
        <div className="show-spec"><span className="k">{t('battery')}</span><span className="v">{car.batteryKwh} kWh</span></div>
        {car.soh
          ? <div className="show-spec"><span className="k">{t('soh')}</span><span className="v">{car.soh.value}%</span></div>
          : <div className="show-spec"><span className="k">{t('year')}</span><span className="v">{car.year}</span></div>}
      </div>
      <button className="btn primary big" onClick={() => go('detail', { id: car.id })}>{t('viewCar')}</button>
    </div>
  );
}

export default function Showcase() {
  const { t, cars, go } = useApp();
  const n = cars.length;

  const [focus, setFocus] = useState(0); // rail: centred (spotlighted) car
  const [spot, setSpot] = useState(null); // rail: hovered car (preview)

  const reduced = useMemo(() => {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
  }, []);

  // ── Autoplay state ───────────────────────────────────────────────────────
  const [suspended, setSuspended] = useState(false); // interaction pause
  const [inView, setInView] = useState(true);        // showcase on screen?
  const [docVisible, setDocVisible] = useState(true); // browser tab visible?
  const rootRef = useRef(null);
  const resumeRef = useRef(null);  // pending resume timer
  const hoverRef = useRef(false);  // pointer currently over the showcase
  const focusRef = useRef(false);  // keyboard focus currently inside it
  const playing = !reduced && inView && docVisible && !suspended;

  // Pause while the browser tab is hidden (the rail interval would keep
  // firing in the background otherwise).
  useEffect(() => {
    const onVis = () => setDocVisible(!document.hidden);
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Pause while the showcase is scrolled off-screen — no CPU burn for
  // motion nobody can see.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Interaction-pause helpers. holdPause() sticks (hover / focus);
  // pokePause() is for momentary actions (clicks, arrows) and schedules
  // its own resume. A scheduled resume only fires if the pointer has left
  // AND focus has left — otherwise the leave/blur-out handler re-arms it.
  const clearResume = () => {
    if (resumeRef.current) { clearTimeout(resumeRef.current); resumeRef.current = null; }
  };
  const scheduleResume = () => {
    clearResume();
    resumeRef.current = setTimeout(() => {
      resumeRef.current = null;
      if (!hoverRef.current && !focusRef.current) setSuspended(false);
    }, RESUME_MS);
  };
  const holdPause = () => { clearResume(); setSuspended(true); };
  const pokePause = () => { setSuspended(true); scheduleResume(); };
  useEffect(() => clearResume, []); // never leak the timer past unmount

  // Rail autoplay: advance the spotlight on a steady ~3s cadence (the
  // existing .55s CSS transitions turn each step into the arc glide).
  useEffect(() => {
    if (!playing || n < 2) return undefined;
    const id = setInterval(() => {
      setFocus((f) => (f + 1) % n);
      setSpot(null);
    }, RAIL_AUTO_MS);
    return () => clearInterval(id);
  }, [playing, n]);

  // ── Rail geometry ────────────────────────────────────────────────────────
  const spotIdx = spot ?? focus;
  const railItems = RAIL_OFFS.map((off) => {
    const idx = (((focus + off) % n) + n) % n;
    return { car: cars[idx], idx, off, dist: Math.abs(off) };
  });

  function railClick(idx) {
    pokePause();
    if (idx === focus) go('detail', { id: cars[idx].id });
    else { setFocus(idx); setSpot(null); }
  }

  // ── Pager wiring ─────────────────────────────────────────────────────────
  const infoCar = cars[spotIdx];
  function cycle(dir) {
    pokePause();
    setFocus((f) => (((f + dir) % n) + n) % n);
    setSpot(null);
  }

  if (!infoCar) return null;

  return (
    <div
      className="showcase"
      ref={rootRef}
      onPointerEnter={(e) => {
        if (e.pointerType === 'touch') return; // taps are not hover
        hoverRef.current = true; holdPause();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'touch') return;
        hoverRef.current = false; scheduleResume();
      }}
      onFocus={(e) => {
        // Only KEYBOARD focus sticks as a pause (mouse clicks focus the
        // control too, but their own pokePause already arms the resume).
        let keyboard = true;
        try { keyboard = e.target.matches(':focus-visible'); } catch { /* keep default */ }
        if (keyboard) focusRef.current = true;
        holdPause();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          focusRef.current = false;
          scheduleResume();
        }
      }}
    >
      <div className="selector-head">
        <h2>{t('showcase')}</h2>
      </div>
      <p className="show-sub">{t('showcaseSub')}</p>

      <div className="rail-stage" aria-label={t('dragHint')}>
        {railItems.map(({ car, idx, off, dist }) => {
          const isSpot = idx === spotIdx;
          const style = {
            left: `${50 + off * 21}%`,
            top: `${dist * dist * 9}px`,
            width: off === 0 ? '37%' : '28%',
            zIndex: isSpot ? 8 : 6 - dist,
            transform: `translateX(-50%) scale(${(1 - dist * 0.13) * (isSpot && off !== 0 ? 1.14 : 1)})`,
            opacity: Math.max(0.25, (isSpot ? 1 : 1 - dist * 0.22) - (spot !== null && spot !== focus && !isSpot ? 0.15 : 0)),
            filter: isSpot ? 'none' : `blur(${(dist * 1.1).toFixed(2)}px)`,
          };
          return (
            <div
              key={car.id}
              className={isSpot ? 'show-car spot' : 'show-car'}
              style={style}
              role="button"
              aria-label={car.name}
              onMouseEnter={() => setSpot(idx)}
              onMouseLeave={() => setSpot(null)}
              onClick={() => railClick(idx)}
            >
              <CarPhoto car={car} />
            </div>
          );
        })}
      </div>

      <div className="show-foot">
        <SpotInfo key={infoCar.id} car={infoCar} />
        <CarPager index={spotIdx} total={n} onPrev={() => cycle(-1)} onNext={() => cycle(1)} />
      </div>
    </div>
  );
}
