import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GUIDES, FAQS } from '../data/seed';
import Reveal from '../components/Reveal';

// Guides & FAQ. The FAQ uses an animated accordion (a measured-height
// expand/collapse) instead of the native <details> snap, so opening an
// answer feels smooth; only one answer is open at a time.
export default function Guides() {
  const { t, lang } = useApp();
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="page">
      <h1>{t('guidesTitle')}</h1>
      <div className="grid">
        {GUIDES.map((g, i) => (
          <Reveal key={g.id} delay={i * 90}>
            <article className="trust-card">
              <span className="muted">{g.model}</span>
              <h3>{g.title[lang]}</h3>
              <p>{g.body[lang]}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <h2>FAQ</h2>
      {FAQS.map((f, i) => {
        const open = openIdx === i;
        return (
          <div className={open ? 'faq open' : 'faq'} key={i}>
            <button
              className="faq-q"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? -1 : i)}
            >
              <span>{f.q[lang]}</span>
              <span className="faq-chevron" aria-hidden="true">▾</span>
            </button>
            <div className="faq-a" style={{ maxHeight: open ? '300px' : '0px' }}>
              <p>{f.a[lang]}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
