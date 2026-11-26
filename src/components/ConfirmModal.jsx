import { useApp } from '../context/AppContext';

// Confirmation dialog for destructive actions (deletions, listing
// rejection). The request lives in AppContext (askConfirm); this component
// only renders it. Nothing destructive anywhere in the app runs without
// passing through here first.
export default function ConfirmModal() {
  const { t, confirmReq, resolveConfirm } = useApp();
  if (!confirmReq) return null;
  return (
    <div className="modal-overlay" role="presentation" onClick={() => resolveConfirm(false)}>
      <div
        className="modal-card"
        role="alertdialog"
        aria-modal="true"
        aria-label={confirmReq.title}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>{confirmReq.title}</h3>
        {confirmReq.body && <p>{confirmReq.body}</p>}
        <div className="card-actions modal-actions">
          <button className="btn ghost" onClick={() => resolveConfirm(false)}>{t('cancel')}</button>
          <button className="btn primary danger-btn" onClick={() => resolveConfirm(true)}>
            {confirmReq.confirmLabel || t('confirmYes')}
          </button>
        </div>
      </div>
    </div>
  );
}
