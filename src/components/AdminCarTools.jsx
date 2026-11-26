import { useState } from 'react';
import { useApp } from '../context/AppContext';

// Admin edit-mode tools for a car (card or detail page). Renders ONLY for
// an admin account with Edit mode ON (header toggle); the context handlers
// re-check the account role, so this is the visible half of the rule.
// Name + price are editable inline; deletion always goes through the
// confirmation modal first.
export default function AdminCarTools({ car, onDeleted }) {
  const { t, can, editMode, updateCar, deleteCar, askConfirm, showToast } = useApp();
  const [name, setName] = useState(car.name);
  const [price, setPrice] = useState(car.price);
  if (!can.isAdmin || !editMode) return null;
  return (
    <div className="admin-tools">
      <label>{t('carName')}
        <input value={name} onChange={(e) => setName(e.target.value)} aria-label={t('carName')} />
      </label>
      <label>{t('price')} ({t('egp')})
        <input type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} aria-label={t('price')} />
      </label>
      <div className="card-actions">
        <button
          type="button" className="btn primary small"
          onClick={() => {
            updateCar(car.id, { name: name.trim() || car.name, price: Number(price) || car.price });
            showToast(t('savedOk'));
          }}
        >
          {t('saveChanges')}
        </button>
        <button
          type="button" className="btn ghost small danger"
          onClick={() => askConfirm({
            title: t('confirmTitle'),
            body: `${car.name} — ${t('confirmCarBody')}`,
            onConfirm: () => {
              deleteCar(car.id);
              showToast(t('deletedOk'));
              if (onDeleted) onDeleted();
            },
          })}
        >
          {t('deleteBtn')}
        </button>
      </div>
    </div>
  );
}
