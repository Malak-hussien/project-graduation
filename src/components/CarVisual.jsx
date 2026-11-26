import { useApp } from '../context/AppContext';

// ─────────────────────────────────────────────────────────────────────────────
// Stylised SVG car used across the site (cards, detail, and the 3D-feel
// Experience). In the Experience it becomes interactive:
//  - `rotate`  (-30..30) skews the car slightly to suggest turning it
//  - `xray`    makes the body transparent and reveals battery / motors /
//              inverter + orange high-voltage cables (the X-Ray view, FR-3D-03)
//  - `exploded`(0..1) separates the component groups (Exploded view, FR-3D-04)
//  - `onSelect(partId)` makes the internal parts clickable hotspots
// The production target is a real GLB model per car; this SVG is the
// approved lightweight fallback pattern (FR-3D-06).
// ─────────────────────────────────────────────────────────────────────────────
export default function CarVisual({ hue = 210, xray = false, exploded = 0, rotate = 0, selected = null, onSelect = null, energy = false }) {
  const { lang } = useApp();
  const body = `hsl(${hue} 70% 52%)`;
  const dark = `hsl(${hue} 65% 34%)`;
  const e = exploded;
  const partProps = (id) => ({
    onClick: onSelect ? () => onSelect(id) : undefined,
    style: { cursor: onSelect ? 'pointer' : 'default', opacity: selected && selected !== id ? 0.45 : 1 },
    className: 'car-part',
  });

  return (
    <svg viewBox="0 0 640 280" className="car-visual" role="img"
      aria-label={lang === 'ar' ? 'رسم تفاعلي لسيارة كهربائية بمكوناتها الداخلية' : 'Interactive drawing of an electric car and its internal components'}
      style={{ transform: `perspective(900px) rotateY(${rotate}deg)` }}>
      {/* ground shadow */}
      <ellipse cx="320" cy="238" rx="272" ry="16" fill="rgba(0,0,0,.35)" />

      {/* ── internal components (revealed by X-Ray / exploded) ── */}
      <g className={xray || e > 0 ? 'internals on' : 'internals'}>
        {/* battery pack in the floor */}
        <g {...partProps('battery')} transform={`translate(0 ${e * 46})`}>
          <rect x="205" y="196" width="230" height="26" rx="6" fill="#22c55e" stroke="#14532d" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={230 + i * 24} y1="198" x2={230 + i * 24} y2="220" stroke="#14532d" strokeWidth="2" />
          ))}
        </g>
        {/* rear drive unit */}
        <g {...partProps('motor-rear')} transform={`translate(${-e * 26} ${e * 30})`}>
          <circle cx="150" cy="200" r="21" fill="#94a3b8" stroke="#475569" strokeWidth="3" />
          <circle cx="150" cy="200" r="8" fill="#475569" />
        </g>
        {/* front drive unit */}
        <g {...partProps('motor-front')} transform={`translate(${e * 26} ${e * 30})`}>
          <circle cx="490" cy="200" r="21" fill="#94a3b8" stroke="#475569" strokeWidth="3" />
          <circle cx="490" cy="200" r="8" fill="#475569" />
        </g>
        {/* inverter */}
        <g {...partProps('inverter')} transform={`translate(0 ${-e * 20})`}>
          <rect x="292" y="150" width="56" height="30" rx="5" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
        </g>
        {/* orange HV cables: battery -> inverter -> motors (energy flow animates) */}
        <path d="M256 196 L312 180 M384 180 L462 192 M228 196 L176 198" stroke="#ff6a00" strokeWidth="5" fill="none"
          className={energy ? 'hv-flow' : ''} strokeLinecap="round" />
        {/* charge port */}
        <g {...partProps('charger')}>
          <rect x="66" y="132" width="20" height="14" rx="4" fill="#38bdf8" stroke="#075985" strokeWidth="2" />
        </g>
      </g>

      {/* ── body ── */}
      <g style={{ opacity: xray ? 0.28 : 1, transition: 'opacity .4s' }}>
        <path d="M40 196 C60 150 120 138 190 128 C235 84 300 66 372 70 C448 74 512 104 566 140 C596 152 606 168 602 196 L560 202 C556 176 532 162 502 162 C472 162 452 178 448 202 L196 202 C192 176 170 162 142 162 C112 162 90 178 86 202 L48 202 C38 202 34 200 40 196 Z"
          fill={body} stroke={dark} strokeWidth="3" />
        {/* glasshouse — lifts up in exploded view */}
        <g transform={`translate(0 ${-e * 34})`}>
          <path d="M212 124 C252 88 302 76 360 78 C402 80 440 96 472 122 L446 126 C420 104 388 94 350 94 L268 96 C244 98 226 108 212 124 Z"
            fill="#bae6fd" opacity=".85" />
          <line x1="330" y1="80" x2="330" y2="126" stroke={dark} strokeWidth="5" />
        </g>
        <rect x="238" y="132" width="150" height="7" rx="3.5" fill={dark} opacity=".55" />
        {/* side mirror — its own hotspot in the Experience */}
        <g {...partProps('mirrors')}>
          <rect x="452" y="112" width="26" height="15" rx="6" fill={dark} stroke="#0f172a" />
        </g>
      </g>

      {/* wheels */}
      <g transform={`translate(${-e * 34} 0)`}>
        <circle cx="142" cy="204" r="34" fill="#0f172a" stroke="#334155" strokeWidth="4" />
        <circle cx="142" cy="204" r="15" fill="#94a3b8" />
      </g>
      <g transform={`translate(${e * 34} 0)`}>
        <circle cx="502" cy="204" r="34" fill="#0f172a" stroke="#334155" strokeWidth="4" />
        <circle cx="502" cy="204" r="15" fill="#94a3b8" />
      </g>
    </svg>
  );
}
