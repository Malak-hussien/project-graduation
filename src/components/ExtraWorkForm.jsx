import { useState } from 'react';
import { useApp } from '../context/AppContext';

// Extra-work request — the CENTER side of the FR-BKG-08 gate: describe the
// extra work + its estimated cost; the owner approves/rejects it on the
// Tracking page. Shared by the Center dashboard and the Tracking page.
// Rendering this form is not the permission: AppContext.requestExtraWork
// itself refuses unless the signed-in account is a center account.
export default function ExtraWorkForm({ job }) {
  const { t, requestExtraWork, showToast } = useApp();
  const [desc, setDesc] = useState('');
  const [cost, setCost] = useState('');
  if (job.extraWork?.status === 'pending') {
    return <p className="muted">⚠ {t('extraPending')}: {job.extraWork.desc} · {job.extraWork.cost}</p>;
  }
  if (job.extraWork?.status === 'approved') return <p className="muted">✓ {t('extraApproved')}: {job.extraWork.desc}</p>;
  if (job.extraWork?.status === 'rejected') return <p className="muted">✕ {t('extraRejected')}: {job.extraWork.desc}</p>;
  if (job.stage < 2 || job.stage >= 6) return null; // only mid-service
  return (
    <form
      className="extra-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!desc.trim() || !cost) return;
        requestExtraWork(job.id, { desc: desc.trim(), cost });
        setDesc(''); setCost('');
        showToast(t('extraSent'));
      }}
    >
      <span className="muted">{t('extraWork')}</span>
      <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={t('extraWorkDescPh')} aria-label={t('extraWork')} />
      <input type="number" min="1" value={cost} onChange={(e) => setCost(e.target.value)} placeholder={t('extraWorkCost')} aria-label={t('extraWorkCost')} />
      <button className="btn ghost small" type="submit">{t('requestExtra')}</button>
    </form>
  );
}
