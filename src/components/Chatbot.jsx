import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { fmtPrice } from '../data/seed';

// Rule-based assistant (FR-AI): it answers ONLY from the site's own data.
// If the data isn't there, it says so and offers a human route (FR-AI-03/04) —
// it must never invent a price, SOH or availability figure.
// Expand / compress glyphs for the panel-size toggle (stroke = currentColor,
// so they follow the .icon-btn colour in both themes).
const ExpandIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 4H4v5" /><path d="M15 4h5v5" /><path d="M9 20H4v-5" /><path d="M15 20h5v-5" />
  </svg>
);
const ShrinkIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 9h5V4" /><path d="M20 9h-5V4" /><path d="M4 15h5v5" /><path d="M20 15h-5v5" />
  </svg>
);

export default function Chatbot() {
  const { t, lang, cars, go, chatSignal } = useApp();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Other surfaces can ask the assistant to open (signal pattern).
  useEffect(() => { if (chatSignal > 0) setOpen(true); }, [chatSignal]);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState([{ from: 'bot', text: null, key: 'botHello' }]);

  function answer(qRaw) {
    const q = qRaw.toLowerCase();
    const car = cars.find((c) => q.includes(c.name.toLowerCase()) || q.includes(c.brand.toLowerCase()));
    const wantsPrice = /price|سعر|بكام|كام/.test(q);
    const wantsRange = /range|مدى|يمشي|مشوار/.test(q);
    const wantsSoh = /soh|بطارية|battery|صحة/.test(q);
    const wantsBook = /book|حجز|تجربة|test/.test(q);

    if (wantsBook) return { text: lang === 'ar' ? 'تقدر تحجز تجربة قيادة كضيف برقم الموبايل بس من صفحة أي عربية، أو من الشركاء.' : 'You can book a test drive as a guest with just your phone number, from any car page or Partners.' };
    if (car && wantsPrice) return { text: `${car.name}: ${fmtPrice(car.price, lang)} ${t('egp')}${car.condition === 'new' ? ` (${t('from')})` : ''}` };
    if (car && wantsRange) return { text: `${car.name}: ${t('range')} ${car.rangeKm} ${t('km')} · ${t('battery')} ${car.batteryKwh} kWh` };
    if (car && wantsSoh && car.soh) return { text: `${car.name}: SOH ${car.soh.value}% · ${car.soh.source[lang]} · ${car.soh.date}` };
    if (car) return { text: `${car.name} — ${car.desc[lang]}` };
    if (wantsPrice || wantsRange || wantsSoh) return { key: 'botUnknown' };
    return { key: 'botUnknown' };
  }

  function send() {
    const text = input.trim();
    if (!text) return;
    const reply = answer(text);
    setMsgs((m) => [...m, { from: 'user', text }, { from: 'bot', ...reply }]);
    setInput('');
  }

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen(!open)} aria-label={t('askBot')}>💬</button>
      {open && (
        <div className={expanded ? 'chat-panel expanded' : 'chat-panel'} role="dialog" aria-label={t('askBot')}>
          <div className="chat-head">
            <strong>{t('askBot')}</strong>
            <div className="chat-head-actions">
              <button className="icon-btn" onClick={() => setExpanded(!expanded)}
                aria-label={t(expanded ? 'shrinkChat' : 'expandChat')} title={t(expanded ? 'shrinkChat' : 'expandChat')}>
                {expanded ? ShrinkIcon : ExpandIcon}
              </button>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label="close">✕</button>
            </div>
          </div>
          <div className="chat-msgs">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === 'bot' ? 'msg bot' : 'msg user'}>
                {m.text || t(m.key)}
              </div>
            ))}
          </div>
          <button className="btn ghost wide" onClick={() => { setOpen(false); go('partners'); }}>{t('botHuman')}</button>
          <div className="chat-input">
            <input value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()} placeholder={t('botPlaceholder')} />
            <button className="btn primary" onClick={send}>{t('send')}</button>
          </div>
        </div>
      )}
    </>
  );
}
