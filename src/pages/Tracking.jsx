import { useApp } from '../context/AppContext';
import { CENTERS, STAGES, PARTS, fmtPrice } from '../data/seed';
import ExtraWorkForm from '../components/ExtraWorkForm';

// Maintenance Tracking (FR-TRK): the 7-stage timeline, enforced forward-only
// in the store. PERMISSIONS follow the signed-in ACCOUNT (AppContext `can`):
//  • center account → stage controls (advance / waiting-for-parts) + the
//    extra-work request form, right here on each job card;
//  • owner account → (buyer/seller account AND the job's car is theirs) the
//    extra-work approve/reject gate;
//  • everyone else simply follows the timeline.
// When a job reaches Delivered, its service report appears here and in the
// owner's profile — and it is printable (print view = the PDF, FR-TRK-06).
export default function Tracking() {
  const { t, lang, jobs, cars, decideExtraWork, can, user, advanceJob, setJobWaiting } = useApp();
  const ownedIds = user?.ownedCarIds || [];

  return (
    <div className="page">
      <h1>{t('tracking')}</h1>
      {jobs.map((job) => {
        const car = cars.find((c) => c.id === job.carId);
        const center = CENTERS.find((c) => c.id === job.centerId);
        const part = PARTS.find((p) => p.id === job.part);
        const mine = ownedIds.includes(job.carId);
        const canDecide = can.ownJobs && mine && job.extraWork?.status === 'pending';
        return (
          <article className="job-card" key={job.id}>
            <div className="job-head">
              <strong>{job.id} · {car?.name}</strong>
              <span className="muted">{center?.name[lang]}</span>
              {job.subStatus === 'parts' && <span className="waiting-badge">⏳ {t('waitingParts')}</span>}
            </div>
            {part && <p className="muted">{t('servicePart')}: {part.name[lang]}</p>}
            {job.note && <p>{t('note')}: {job.note[lang]}</p>}

            {/* Center stage controls — center accounts only. The same
                handlers are guarded in AppContext, so this is the visible
                half of the permission, not the only half. */}
            {can.manageJobs && job.stage < 6 && (
              <div className="card-actions">
                <button className="btn primary small" onClick={() => advanceJob(job.id)}>{t('advance')}</button>
                {job.subStatus === 'parts'
                  ? <button className="btn ghost small" onClick={() => setJobWaiting(job.id, false)}>{t('clearWaiting')}</button>
                  : <button className="btn ghost small" onClick={() => setJobWaiting(job.id, true)}>{t('setWaiting')}</button>}
              </div>
            )}
            {can.manageJobs && <ExtraWorkForm job={job} />}

            {/* Extra-work cost-approval gate (FR-BKG-08): the center asked,
                the OWNER decides — nothing extra is done or charged without
                this approval. Buttons render only for the owner side;
                everyone else just sees that a decision is pending. */}
            {job.extraWork?.status === 'pending' && (
              <div className="extra-work-card">
                <strong>⚠ {t('extraWork')}</strong>
                <p>{job.extraWork.desc}</p>
                <p>{t('extraWorkCost')}: <strong>{fmtPrice(job.extraWork.cost, lang)} {t('egp')}</strong></p>
                {canDecide ? (
                  <div className="card-actions">
                    <button className="btn primary small" onClick={() => decideExtraWork(job.id, true)}>{t('approveExtra')}</button>
                    <button className="btn ghost small danger" onClick={() => decideExtraWork(job.id, false)}>{t('rejectExtra')}</button>
                  </div>
                ) : (
                  <p className="muted">⏳ {t('extraPending')}</p>
                )}
              </div>
            )}
            {job.extraWork?.status === 'approved' && (
              <p><span className="chip ok-chip">✓ {t('extraApproved')} — {job.extraWork.desc} · {fmtPrice(job.extraWork.cost, lang)} {t('egp')}</span></p>
            )}
            {job.extraWork?.status === 'rejected' && (
              <p><span className="chip">✕ {t('extraRejected')} — {job.extraWork.desc}</span></p>
            )}

            <ol className="timeline">
              {STAGES.map((s, i) => {
                const hist = job.history.find((h) => h.stage === i);
                return (
                  <li key={i} className={i < job.stage ? 'done' : i === job.stage ? 'current' : ''}>
                    <span className="tl-dot">{i < job.stage ? '✓' : i + 1}</span>
                    <span className="tl-label">{s[lang]}</span>
                    {hist && <span className="tl-at">{hist.at}</span>}
                  </li>
                );
              })}
            </ol>

            {job.stage === 6 && job.report && (
              <div className="report-card" id={`report-${job.id}`}>
                <h3>🧾 {t('report')} — {job.id}</h3>
                <p><strong>{t('workDone')}:</strong> {job.report.work[lang]}</p>
                <p><strong>{t('partsReplaced')}:</strong> {job.report.parts[lang]}</p>
                <p><strong>{t('cost')}:</strong> {fmtPrice(job.report.cost, lang)} {t('egp')}</p>
                <p><strong>{t('nextService')}:</strong> {job.report.nextService}</p>
                <button className="btn primary" onClick={() => window.print()}>{t('print')}</button>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
