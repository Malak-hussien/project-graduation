import { useApp } from '../context/AppContext';
import CarCard from '../components/CarCard';

// Favourites page: every car the user hearted (state persists through the
// guarded store, key 'ev-favs'). Removing works right here — the heart on
// each card toggles the same shared state, so the card simply leaves the
// list. "Clear all" wipes the whole list in one tap.
export default function Favorites() {
  const { t, cars, favs, clearFavs, go } = useApp();
  const favCars = cars.filter((c) => favs.includes(c.id));

  return (
    <div className="page">
      <div className="section-head">
        <h1>♥ {t('favorites')} {favCars.length > 0 && <span className="muted">({favCars.length})</span>}</h1>
        {favCars.length > 0 && (
          <button className="btn ghost" onClick={clearFavs}>{t('clearAll')}</button>
        )}
      </div>

      {favCars.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">♡</span>
          <p>{t('favEmpty')}</p>
          <button className="btn primary big" onClick={() => go('catalog')}>{t('heroCta')}</button>
        </div>
      ) : (
        <div className="grid">
          {favCars.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      )}
    </div>
  );
}
