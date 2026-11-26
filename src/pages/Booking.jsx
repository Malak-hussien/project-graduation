import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PARTS } from '../data/seed';

// Booking (FR-BKG): test-drive and service bookings from the signed-in
// account. For a service booking the customer picks the service type — and optionally
// the specific part they want looked at — right inside this form; the choice
// is stored on the booking and is visible to the receiving center.
export default function Booking() {
  const { t, lang, cars, route, addBooking, go, partners: directory } = useApp();
  const type = route.params.type || 'test';
  const car = cars.find((c) => c.id === route.params.carId) || cars[0];
  const partners = directory.filter((x) => x.type === (type === 'test' ? 'dealer' : 'center'));

  const [form, setForm] = useState({ name: '', phone: '', partnerId: partners[0]?.id || '', time: '', serviceType: 'periodic', partId: '' });
  const [done, setDone] = useState(null);
  const [error, setError] = useState('');

  function submit(e) {
    e.preventDefault();
    // Egyptian mobile validation — invalid numbers are rejected (FR-BKG-01).
    if (!/^01[0-9]{9}$/.test(form.phone.trim())) {
      setError(lang === 'ar' ? 'من فضلك اكتب رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01).' : 'Please enter a valid Egyptian mobile number (11 digits starting 01).');
      return;
    }
    const booking = addBooking({
      type, carId: car.id, partnerId: form.partnerId, time: form.time,
      name: form.name, phone: form.phone, part: form.partId || null, serviceType: form.serviceType,
    });
    setDone(booking);
  }

  if (done) {
    return (
      <div className="page narrow">
        <div className="success-card">
          <h1>✓ {t('bookingOk')}</h1>
          <p>{t('yourRef')}: <strong className="ltr">{done.ref}</strong></p>
          <p>{car.name} · {partners.find((p) => p.id === done.partnerId)?.name[lang]}</p>
          {type === 'service' && <button className="btn primary" onClick={() => go('tracking')}>{t('tracking')}</button>}
          <button className="btn ghost" onClick={() => go('home')}>{t('home')}</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page narrow">
      <h1>{type === 'test' ? t('bookTest') : t('bookService')} — {car.name}</h1>
      {type === 'test' && <p className="muted">{t('guestNote')}</p>}
      <form className="form" onSubmit={submit}>
        <label>{t('name')}<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>{t('phone')}<input required inputMode="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="01xxxxxxxxx" /></label>
        <label>{type === 'test' ? t('dealer') : t('center')}
          <select value={form.partnerId} onChange={(e) => setForm({ ...form, partnerId: e.target.value })}>
            {partners.map((p) => <option key={p.id} value={p.id}>{p.name[lang]} — {p.city[lang]}</option>)}
          </select></label>
        {type === 'service' && (
          <label>{t('serviceType')}
            <select value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })}>
              <option value="periodic">{lang === 'ar' ? 'صيانة دورية' : 'Periodic service'}</option>
              <option value="battery">{lang === 'ar' ? 'فحص بطارية / SOH' : 'Battery / SOH check'}</option>
              <option value="fault">{lang === 'ar' ? 'عطل محدد' : 'Specific fault'}</option>
            </select></label>
        )}
        {type === 'service' && (
          <label>{t('servicePart')}
            <select value={form.partId} onChange={(e) => setForm({ ...form, partId: e.target.value })}>
              <option value="">{t('noPart')}</option>
              {PARTS.map((p) => <option key={p.id} value={p.id}>{p.name[lang]}</option>)}
            </select></label>
        )}
        <label>{t('time')}<input required type="datetime-local" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></label>
        {error && <p className="error">{error}</p>}
        <button className="btn primary big" type="submit">{t('submit')}</button>
      </form>
    </div>
  );
}
