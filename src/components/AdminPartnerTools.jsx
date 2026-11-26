import { useState } from 'react';
import { useApp } from '../context/AppContext';

// Admin edit-mode tools for a partner entry (card or detail page). Same
// contract as AdminCarTools: admin account + Edit mode ON, edits save to
// the guarded store, deletion only after the confirmation modal.
export default function AdminPartnerTools({ partner, onDeleted }) {
  const { t, lang, can, editMode, updatePartner, deletePartner, askConfirm, showToast } = useApp();
  const [name, setName] = useState(partner.name[lang]);
  const [phone, setPhone] = useState(partner.phone);
  if (!can.isAdmin || !editMode) return null;
  return (
    <div className="admin-tools">
      <label>{t('partner')}
        <input value={name} onChange={(e) => setName(e.target.value)} aria-label={t('partner')} />
      </label>
      <label>{t('phone')}
        <input className="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} aria-label={t('phone')} />
      </label>
      <div className="card-actions">
        <button
          type="button" className="btn primary small"
          onClick={() => {
            updatePartner(partner.id, { name: { [lang]: name.trim() || partner.name[lang] }, phone: phone.trim() || partner.phone });
            showToast(t('savedOk'));
          }}
        >
          {t('saveChanges')}
        </button>
        <button
          type="button" className="btn ghost small danger"
          onClick={() => askConfirm({
            title: t('confirmTitle'),
            body: `${partner.name[lang]} — ${t('confirmPartnerBody')}`,
            onConfirm: () => {
              deletePartner(partner.id);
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
