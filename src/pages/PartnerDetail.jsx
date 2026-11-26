import { useState } from 'react';
import { useApp } from '../context/AppContext';
import WhatsAppBtn from '../components/WhatsAppBtn';
import AdminPartnerTools from '../components/AdminPartnerTools';
import { Stars, waPartnerMsg } from './Partners';

// Partner detail: identity, the live computed rating, the full review
// list, and an add-review form for the signed-in user. Submitting a review
// writes through AppContext (persisted via the guarded store) and the
// average + count update everywhere immediately.
export default function PartnerDetail() {
  const { t, lang, L, route, goBack, goTab, canGoBack, reviews, ratingOf, addReview, user, showToast, partners } = useApp();
  const p = partners.find((x) => x.id === route.params.id);
  const list = p ? (reviews[p.id] || []) : [];
  const r = p ? ratingOf(p) : { avg: 0, count: 0 };
  const [stars, setStars] = useState(5);
  const [text, setText] = useState('');
  if (!p) {
    return (
      <div className="page narrow-wide">
        <button className="linklike" onClick={() => goTab('partners')}>‹ {t('partners')}</button>
        <p className="empty">{t('noResults')}</p>
      </div>
    );
  }

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    addReview(p.id, { stars, text: text.trim() });
    setText('');
    setStars(5);
    showToast(t('reviewThanks'));
  }

  return (
    <div className="page narrow-wide">
      {/* breadcrumb back: returns to wherever the user came from when there
          is history, otherwise falls back to the Partners root */}
      <button className="linklike" onClick={() => (canGoBack ? goBack() : goTab('partners'))}>‹ {t('partners')}</button>
      <div className="partner-hero">
        <div>
          <h1>{p.name[lang]}</h1>
          <p className="muted">
            {p.type === 'dealer' ? t('dealer') : t('center')} · {p.city[lang]}
            {p.authorized && <> · <span className="badge-auth">✓ {t('authorized')}</span></>}
          </p>
          <p className="muted">{t('response')}: {p.responseHrs} {t('hours')} · <span className="ltr">{p.phone}</span></p>
        </div>
        <div className="rating-summary">
          <strong className="rating-big">{r.avg}</strong>
          <Stars value={r.avg} size="1.25rem" />
          <span className="muted">{r.count} {t('reviews')}</span>
        </div>
      </div>

      <div className="card-actions">
        <WhatsAppBtn phone={p.phone} message={waPartnerMsg(p, lang)} className="btn whatsapp big-wa" />
        <a className="btn ghost" href={`tel:${p.phone}`}>{t('call')}</a>
      </div>
      <AdminPartnerTools partner={p} onDeleted={() => goTab('partners')} />

      <h2>{t('reviews')}</h2>
      {list.length === 0 ? <p className="empty">{t('noReviews')}</p> : list.map((rev) => (
        <article className="review-card" key={rev.id}>
          <div className="row-between">
            <strong>{L(rev.name)}</strong>
            <span className="muted ltr">{rev.date}</span>
          </div>
          <Stars value={rev.stars} size=".95rem" />
          <p>{L(rev.text)}</p>
        </article>
      ))}

      <h2>{t('addReview')}</h2>
      <form className="form" onSubmit={submit}>
        <span className="muted">{t('reviewAs')} {L(user?.name)}</span>
        <div className="star-picker" role="radiogroup" aria-label={t('rating')}>
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              type="button" key={i} role="radio" aria-checked={stars === i}
              className={i <= stars ? 'star-pick on' : 'star-pick'}
              onClick={() => setStars(i)} aria-label={`${i} ★`}
            >★</button>
          ))}
          <strong>{stars} / 5</strong>
        </div>
        <label>{t('yourReview')}
          <textarea
            required rows={3} value={text} onChange={(e) => setText(e.target.value)}
            placeholder={t('reviewPh')}
          />
        </label>
        <button className="btn primary" type="submit">{t('submitReview')}</button>
      </form>
    </div>
  );
}
