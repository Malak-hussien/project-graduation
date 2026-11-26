import { useApp } from '../context/AppContext';

// Static, non-interactive SVG car illustration. It is used ONLY as a
// fallback visual where a car has no photo (e.g. a user-submitted listing).
// It deliberately has no interactive modes of any kind — just a clean
// side-profile drawing tinted per car.
export default function CarArt({ hue = 210 }) {
  const { lang } = useApp();
  const body = `hsl(${hue} 70% 52%)`;
  const dark = `hsl(${hue} 65% 34%)`;

  return (
    <svg viewBox="0 0 640 280" className="car-visual" role="img"
      aria-label={lang === 'ar' ? 'رسم لسيارة كهربائية' : 'Drawing of an electric car'}>
      {/* ground shadow */}
      <ellipse cx="320" cy="238" rx="272" ry="16" fill="rgba(0,0,0,.35)" />
      {/* body */}
      <path d="M40 196 C60 150 120 138 190 128 C235 84 300 66 372 70 C448 74 512 104 566 140 C596 152 606 168 602 196 L560 202 C556 176 532 162 502 162 C472 162 452 178 448 202 L196 202 C192 176 170 162 142 162 C112 162 90 178 86 202 L48 202 C38 202 34 200 40 196 Z"
        fill={body} stroke={dark} strokeWidth="3" />
      {/* glasshouse */}
      <path d="M212 124 C252 88 302 76 360 78 C402 80 440 96 472 122 L446 126 C420 104 388 94 350 94 L268 96 C244 98 226 108 212 124 Z"
        fill="#bae6fd" opacity=".85" />
      <line x1="330" y1="80" x2="330" y2="126" stroke={dark} strokeWidth="5" />
      <rect x="238" y="132" width="150" height="7" rx="3.5" fill={dark} opacity=".55" />
      {/* side mirror */}
      <rect x="452" y="112" width="26" height="15" rx="6" fill={dark} stroke="#0f172a" />
      {/* wheels */}
      <circle cx="142" cy="204" r="34" fill="#0f172a" stroke="#334155" strokeWidth="4" />
      <circle cx="142" cy="204" r="15" fill="#94a3b8" />
      <circle cx="502" cy="204" r="34" fill="#0f172a" stroke="#334155" strokeWidth="4" />
      <circle cx="502" cy="204" r="15" fill="#94a3b8" />
    </svg>
  );
}
