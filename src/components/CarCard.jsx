import { useApp } from '../context/AppContext';
import { fmtPrice, sohClass } from '../data/seed';
import CarPhoto from './CarPhoto';
import AdminCarTools from './AdminCarTools';

// Car presentation follows the Sylndr reference Malak chose (2026-11-19):
// a big REAL photo on a light stage with a soft wave, a white circular
// favourite button, a condition tag, then name, one dotted spec line
// (year • mileage • range), a bold price with an estimated monthly
// instalment. The USED variant still shows the SOH badge with source + date
// (FR-MKT-02) and the NEW variant "starting from" + last updated (FR-CAT-06).
export default function CarCard({ car }) {
  const { t, lang, go, compare, toggleCompare, favs, toggleFav } = useApp();
  const inCompare = compare.includes(car.id);
  const isFav = favs.includes(car.id);
  const monthly = Math.round(car.price / 49);

  return (
    <article className="car-card">
      <div className="car-card-media" onClick={() => go('detail', { id: car.id })}>
        <CarPhoto car={car} />
        <button
          className={isFav ? 'fav-circle active' : 'fav-circle'}
          onClick={(e) => { e.stopPropagation(); toggleFav(car.id); }}
          aria-label={t('fav')}
        >{isFav ? '♥' : '♡'}</button>
        <span className={car.condition === 'new' ? 'cond-badge new' : 'cond-badge used'}>
          {car.condition === 'new' ? t('newCars') : t('usedCars')}
        </span>
        {car.soh && (
          <span className={`soh-pill ${sohClass(car.soh.value)}`} title={`${t('sohSource')}: ${car.soh.source[lang]}`}>
            SOH {car.soh.value}%
          </span>
        )}
      </div>
      <div className="car-card-body">
        <h3 onClick={() => go('detail', { id: car.id })}>{car.name}</h3>
        <p className="spec-line">
          <span>{car.year}</span>
          {car.condition === 'used' && <><i>•</i><span>{fmtPrice(car.mileageKm, lang)} {t('km')}</span></>}
          <i>•</i><span>{car.rangeKm} {t('km')} {t('range')}</span>
          <i>•</i><span>{car.batteryKwh} kWh</span>
        </p>
        {car.soh && (
          <p className="soh-meta">{t('soh')}: {car.soh.value}% · {car.soh.source[lang]} · {car.soh.date}</p>
        )}
        {car.condition === 'new' && <p className="updated">{t('updated')}: {car.updated}</p>}
        <p className="price-line">
          <span className="price-big">
            {car.condition === 'new' && <small>{t('from')} </small>}
            {fmtPrice(car.price, lang)} <small>{t('egp')}</small>
          </span>
          <span className="monthly">{fmtPrice(monthly, lang)} {t('egp')} / {t('perMonth')} · {t('estMonthly')}</span>
        </p>
        <div className="card-actions">
          <button className="btn primary" onClick={() => go('detail', { id: car.id })}>{t('explore')} ›</button>
          <button className={inCompare ? 'btn ghost active' : 'btn ghost'} onClick={() => toggleCompare(car.id)}>
            {inCompare ? `✓ ${t('inCompare')}` : t('addCompare')}
          </button>
        </div>
        <AdminCarTools car={car} />
      </div>
    </article>
  );
}
