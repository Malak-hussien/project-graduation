import { useApp } from '../context/AppContext';
import WhatsAppBtn from '../components/WhatsAppBtn';
import AdminPartnerTools from '../components/AdminPartnerTools';

// Partners (FR-DLR / FR-CTR): dealers and maintenance centers as separate
// directories. Ratings here are COMPUTED from the review list (see
// ratingOf in AppContext) — the number on the card is the live average of
// the seeded + user-added reviews, with the review count next to it.
export function Stars({ value, size = '1rem' }) {
  const full = Math.round(value);
  return (
    <span className="stars" style={{ fontSize: size }} aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? 'star on' : 'star'} aria-hidden="true">★</span>
      ))}
    </span>
  );
}

export function waPartnerMsg(p, lang) {
  return lang === 'ar'
    ? `أهلاً ${p.name.ar}، بكلمكم من سوق السيارات الكهربائية — عندي استفسار.`
    : `Hello ${p.name.en}, I'm contacting you from the Electric Car Marketplace — I have a question.`;
}

function PartnerCard({ p }) {
  const { t, lang, go, ratingOf } = useApp();
  const r = ratingOf(p);
  return (
    <div className="partner-card big">
      <div className="partner-top">
        <strong>{p.name[lang]}</strong>
        {p.authorized && <span className="badge-auth">✓ {t('authorized')}</span>}
      </div>
      <span className="muted">{p.type === 'dealer' ? t('dealer') : t('center')} · {p.city[lang]}</span>
      <span className="rating-line">
        <Stars value={r.avg} /> <strong>{r.avg}</strong>
        <span className="muted">({r.count} {t('reviews')}) · {t('response')}: {p.responseHrs} {t('hours')}</span>
      </span>
      <div className="card-actions">
        <button className="btn primary" onClick={() => go('partner', { id: p.id })}>{t('partnerDetails')}</button>
        <WhatsAppBtn phone={p.phone} message={waPartnerMsg(p, lang)} />
        <a className="btn ghost" href={`tel:${p.phone}`}>{t('call')}</a>
      </div>
      <AdminPartnerTools partner={p} />
    </div>
  );
}

export default function Partners() {
  const { t, partners } = useApp();
  const dealers = partners.filter((x) => x.type === 'dealer');
  const centers = partners.filter((x) => x.type === 'center');
  return (
    <div className="page">
      <h1>{t('partners')}</h1>
      <h2>{t('dealers')}</h2>
      <div className="grid">{dealers.map((d) => <PartnerCard key={d.id} p={d} />)}</div>
      <h2>{t('centers')}</h2>
      <div className="grid">{centers.map((c) => <PartnerCard key={c.id} p={c} />)}</div>
    </div>
  );
}
