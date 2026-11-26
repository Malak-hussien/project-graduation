import { useApp } from '../context/AppContext';
import { fmtPrice, sohClass } from '../data/seed';
import CarPhoto from '../components/CarPhoto';
import WhatsAppBtn from '../components/WhatsAppBtn';
import AdminCarTools from '../components/AdminCarTools';
import { CarPager } from '../components/Showcase';
import { Stars, waPartnerMsg } from './Partners';

// Detail page restyled as a SINGLE-PRODUCT page (Malak's presentation
// reference): one big photo on a plain cream (light) / studio (dark) stage
// with a soft shadow, the model name huge and bold with the price small
// directly beneath it, a spec grid of tiny grey labels with values, and a
// thumbnail strip of the OTHER cars with a minimal "← 01 / 09 →" paginator
// that jumps between cars. ONE accent pill is the primary CTA (Book test
// drive); every secondary action is quieter. All content below the hero
// (SOH box, EV Passport, partner cards) works exactly as before.
export default function Detail() {
  const { t, lang, cars, route, go, goTab, toggleCompare, compare, ratingOf, partners } = useApp();
  const car = cars.find((c) => c.id === route.params.id) || cars[0];
  const idx = Math.max(0, cars.findIndex((c) => c.id === car.id));
  const prevCar = cars[(idx - 1 + cars.length) % cars.length];
  const nextCar = cars[(idx + 1) % cars.length];
  const others = cars.filter((c) => c.id !== car.id);
  const dealers = partners.filter((d) => d.type === 'dealer' && car.dealerIds?.includes(d.id));
  const centers = partners.filter((c) => c.type === 'center' && car.centerIds?.includes(c.id));
  const services = 3; // verified services count in the passport summary

  // "Ask about this car on WhatsApp": the contact is whoever sells/services
  // the car — the individual seller's number for a used listing, otherwise
  // the first linked dealer's number (directory numbers from the data).
  const waPhone = car.sellerPhone || dealers[0]?.phone || centers[0]?.phone;
  const waMsg = lang === 'ar'
    ? `أهلاً، بكلمكم من سوق السيارات الكهربائية عن ${car.name} (${car.year}) المعروضة بـ ${fmtPrice(car.price, 'ar')} جنيه — لسه متاحة؟`
    : `Hello, I'm asking from the Electric Car Marketplace about the ${car.name} (${car.year}) listed at EGP ${fmtPrice(car.price, 'en')} — is it still available?`;

  // Spec grid — tiny grey label over each value (the reference's size-grid
  // analogue): range, battery, charge, year, plus mileage / SOH / VIN
  // where the car has them.
  const cells = [
    [t('range'), `${car.rangeKm} ${t('km')}`],
    [t('battery'), `${car.batteryKwh} kWh`],
    [t('charge'), car.charge],
    [t('year'), `${car.year}`],
  ];
  if (car.condition === 'used' && car.mileageKm) cells.push([t('mileage'), `${fmtPrice(car.mileageKm, lang)} ${t('km')}`]);
  if (car.soh) cells.push([t('soh'), `${car.soh.value}%`]);
  if (car.vin) cells.push([t('vin'), car.vin, 'ltr']);

  return (
    <div className="page">
      <div className="detail-hero">
        <div className="detail-stage"><CarPhoto car={car} /></div>

        <div className="detail-main">
          <div className="detail-info">
            <h1 className="detail-name">{car.name}</h1>
            <p className="detail-price">
              {car.condition === 'new' && <>{t('from')} </>}
              {fmtPrice(car.price, lang)} <small>{t('egp')}</small>
            </p>
            {car.condition === 'new' && <p className="updated">{t('updated')}: {car.updated}</p>}
            <p className="muted detail-desc">{car.desc[lang]}</p>

            <div className="spec-grid">
              {cells.map(([k, v, cls]) => (
                <div className="spec-cell" key={k}>
                  <span className="k">{k}</span>
                  <span className={cls ? `v ${cls}` : 'v'}>{v}</span>
                </div>
              ))}
            </div>

            {car.soh && (
              <div className={`soh-box ${sohClass(car.soh.value)}`}>
                <strong>{t('soh')}: {car.soh.value}%</strong>
                <span>{t('sohSource')}: {car.soh.source[lang]}</span>
                <span>{t('sohDate')}: {car.soh.date}</span>
              </div>
            )}

            {car.condition === 'used' && (
              <div className="passport-box">
                <h3>🛂 {t('passport')}</h3>
                <p>{t('passportNote')}</p>
                <p>{services} {t('soldAt')} · SOH {car.soh?.value}%</p>
                <p>{t('seller')}: {car.seller?.[lang]}</p>
              </div>
            )}
          </div>

          <div className="cta-col detail-ctas">
            <AdminCarTools car={car} onDeleted={() => goTab('catalog')} />
            <button className="btn primary big" onClick={() => go('booking', { type: 'test', carId: car.id })}>{t('bookTest')}</button>
            {waPhone && <WhatsAppBtn phone={waPhone} message={waMsg} label={t('askWhatsApp')} className="btn whatsapp" />}
            <button className="btn ghost" onClick={() => go('booking', { type: 'service', carId: car.id })}>{t('bookService')}</button>
            <button className="btn ghost" onClick={() => toggleCompare(car.id)}>
              {compare.includes(car.id) ? `✓ ${t('inCompare')}` : t('addCompare')}
            </button>
          </div>
        </div>

        <div className="thumb-zone">
          <div className="thumb-head">
            <span className="tiny-label">{t('moreCars')}</span>
            <CarPager
              index={idx}
              total={cars.length}
              onPrev={() => go('detail', { id: prevCar.id })}
              onNext={() => go('detail', { id: nextCar.id })}
            />
          </div>
          <div className="thumb-strip">
            {others.map((c) => (
              <button key={c.id} className="thumb" onClick={() => go('detail', { id: c.id })} aria-label={c.name}>
                <CarPhoto car={c} />
                <span>{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {(dealers.length > 0 || centers.length > 0) && (
        <section>
          <h2>{t('partners')}</h2>
          <div className="grid">
            {[...dealers, ...centers].map((p) => {
              const r = ratingOf(p);
              return (
                <div className="partner-card" key={p.id}>
                  <strong>{p.name[lang]}</strong>
                  <span className="muted">{p.city[lang]}</span>
                  {p.authorized && <span className="badge-auth">✓ {t('authorized')}</span>}
                  <span className="rating-line"><Stars value={r.avg} size=".9rem" /> <strong>{r.avg}</strong> <span className="muted">({r.count} {t('reviews')})</span></span>
                  <div className="card-actions">
                    <button className="btn ghost small" onClick={() => go('partner', { id: p.id })}>{t('partnerDetails')}</button>
                    <WhatsAppBtn phone={p.phone} message={waPartnerMsg(p, lang)} small />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
