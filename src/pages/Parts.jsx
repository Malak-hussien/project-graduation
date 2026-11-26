import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { SPARE_PARTS, PART_CATEGORIES, PARTS_DESK_PHONE, fmtPrice } from '../data/seed';
import WhatsAppBtn from '../components/WhatsAppBtn';

// Spare Parts catalog: one card per part, built from the real photographs
// in public/parts/. Category chips + name search filter the list; every
// card states which car models the part fits — and when one of the
// signed-in user's own cars matches, it says so.
export default function Parts() {
  const { t, lang, L, cars, user } = useApp();
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');

  const ownedNames = useMemo(
    () => cars.filter((c) => user?.ownedCarIds?.includes(c.id)).map((c) => c.name),
    [cars, user],
  );

  const list = useMemo(() => SPARE_PARTS.filter((p) => {
    if (cat !== 'all' && p.cat !== cat) return false;
    const needle = q.trim().toLowerCase();
    if (!needle) return true;
    return (
      p.name.ar.toLowerCase().includes(needle)
      || p.name.en.toLowerCase().includes(needle)
      || p.models.some((m) => m.toLowerCase().includes(needle))
    );
  }), [cat, q]);

  const catName = (id) => L(PART_CATEGORIES.find((c) => c.id === id)?.name || { ar: '', en: '' });

  return (
    <div className="page">
      <h1>{t('parts')}</h1>
      <p className="muted">{t('partsGuide')}</p>

      <div className="filters">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('partSearchPh')}
          aria-label={t('partSearchPh')}
        />
      </div>
      <div className="chips" role="group" aria-label={t('parts')}>
        <button className={cat === 'all' ? 'chip-btn active' : 'chip-btn'} onClick={() => setCat('all')}>{t('all')}</button>
        {PART_CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={cat === c.id ? 'chip-btn active' : 'chip-btn'}
            onClick={() => setCat(c.id)}
          >
            {L(c.name)}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <p className="empty">{t('noResults')}</p>
      ) : (
        <div className="grid parts-grid">
          {list.map((p) => {
            const mine = p.universal ? ownedNames : p.models.filter((m) => ownedNames.includes(m));
            const fitsMine = p.universal ? ownedNames.length > 0 : mine.length > 0;
            return (
              <article className="part-card" key={p.id}>
                <div className="part-photo-wrap">
                  <img className="part-photo" src={`/parts/${p.photo}`} alt={L(p.name)} loading="lazy" />
                  <span className={p.condition === 'new' ? 'cond-tag new' : 'cond-tag used'}>
                    {p.condition === 'new' ? t('condNew') : t('condUsed')}
                  </span>
                </div>
                <div className="part-body">
                  <div className="row-between">
                    <h3>{L(p.name)}</h3>
                  </div>
                  <span className="chip small-chip">{catName(p.cat)}</span>
                  <p className="muted part-blurb">{L(p.blurb)}</p>
                  {fitsMine ? (
                    <p className="fit-line ok">✓ {t('fitsYours')}: {p.universal ? ownedNames.join('، ') : mine.join('، ')}</p>
                  ) : (
                    <p className="fit-line">{t('fitsLabel')}: {p.universal ? t('allModelsFit') : p.models.join('، ')}</p>
                  )}
                  <div className="row-between part-foot">
                    <strong className="price">{fmtPrice(p.price, lang)}</strong>
                    <WhatsAppBtn
                      phone={PARTS_DESK_PHONE}
                      message={`${t('askAbout')} ${L(p.name)}`}
                      label={t('askPart')}
                      className="btn whatsapp small"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
