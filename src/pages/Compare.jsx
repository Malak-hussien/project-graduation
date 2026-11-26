import { useApp } from '../context/AppContext';
import { fmtPrice } from '../data/seed';
import CarPhoto from '../components/CarPhoto';

export default function Compare() {
  const { t, lang, cars, compare, toggleCompare, go } = useApp();
  const list = cars.filter((c) => compare.includes(c.id));
  const priceLabel = lang === 'ar' ? 'السعر' : 'Price';
  const rows = [
    [priceLabel, (c) => `${c.condition === 'new' ? t('from') + ' ' : ''}${fmtPrice(c.price, lang)} ${t('egp')}`],
    [t('range'), (c) => `${c.rangeKm} ${t('km')}`],
    [t('battery'), (c) => `${c.batteryKwh} kWh`],
    [t('charge'), (c) => c.charge],
    [t('year'), (c) => c.year],
    [t('soh'), (c) => (c.soh ? `${c.soh.value}%` : '—')],
  ];

  if (list.length === 0) {
    return <div className="page"><h1>{t('compare')}</h1><p className="empty">{t('empty')}</p>
      <button className="btn primary" onClick={() => go('catalog')}>{t('catalog')}</button></div>;
  }

  return (
    <div className="page">
      <h1>{t('compare')}</h1>
      <div className="compare-scroll">
        <table className="compare-table">
          <thead>
            <tr><th></th>{list.map((c) => (
              <th key={c.id}>
                <CarPhoto car={c} />
                <div>{c.name}</div>
                <button className="btn ghost small" onClick={() => toggleCompare(c.id)}>✕</button>
              </th>))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, fn]) => (
              <tr key={label}><th>{label}</th>
                {list.map((c) => <td key={c.id}>{fn(c)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="btn ghost" onClick={() => list.forEach((c) => toggleCompare(c.id))}>{t('clearCompare')}</button>
    </div>
  );
}
