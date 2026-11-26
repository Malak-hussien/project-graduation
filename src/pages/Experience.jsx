import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PARTS } from '../data/seed';
import CarVisual from '../components/CarVisual';

// Interactive 3D-feel Experience for the flagship Tesla Model 3 (FR-3D):
// rotate, X-Ray, exploded view, energy flow and clickable part hotspots.
// Selecting a part opens its information panel; in Diagnosis mode the panel
// also shows common faults + the HV safety warning + the preliminary notice,
// exactly as FR-DIAG requires.
export default function Experience() {
  const { t, lang, cars, route, go } = useApp();
  const car = cars.find((c) => c.id === route.params.carId) || cars.find((c) => c.flagship) || cars[0];
  const [rotate, setRotate] = useState(0);
  const [xray, setXray] = useState(true);
  const [exploded, setExploded] = useState(0.35);
  const [energy, setEnergy] = useState(true);
  const [diag, setDiag] = useState(false);
  const [partId, setPartId] = useState('battery');
  const part = PARTS.find((p) => p.id === partId);

  return (
    <div className="page">
      <h1>{t('experience')} — {car.name}</h1>
      <div className="viewer-layout">
        <div className="viewer-stage">
          <CarVisual hue={car.hue} xray={xray} exploded={exploded} rotate={rotate}
            energy={energy} selected={partId} onSelect={setPartId} />
          <div className="viewer-controls">
            <label>{t('rotate')}
              <input type="range" min="-30" max="30" value={rotate} onChange={(e) => setRotate(Number(e.target.value))} />
            </label>
            <label>{t('exploded')}
              <input type="range" min="0" max="1" step="0.05" value={exploded} onChange={(e) => setExploded(Number(e.target.value))} />
            </label>
            <div className="seg">
              <button className={xray ? 'seg-btn active' : 'seg-btn'} onClick={() => setXray(!xray)}>{t('xray')}</button>
              <button className={energy ? 'seg-btn active' : 'seg-btn'} onClick={() => setEnergy(!energy)}>{t('energy')}</button>
              <button className={diag ? 'seg-btn active hv' : 'seg-btn'} onClick={() => setDiag(!diag)}>{t('diagnosisMode')}</button>
            </div>
          </div>
          <div className="part-chips">
            {PARTS.map((p) => (
              <button key={p.id} className={partId === p.id ? 'chip active' : 'chip'} onClick={() => setPartId(p.id)}>
                {p.name[lang]}{p.hv ? ' ⚡' : ''}
              </button>
            ))}
          </div>
        </div>

        <aside className="part-panel">
          <h2>{t('partInfo')}: {part.name[lang]}</h2>
          <p>{part.desc[lang]}</p>
          {diag && (
            <>
              <h3>{t('commonFaults')}</h3>
              <ul>{part.faults[lang].map((f, i) => <li key={i}>{f}</li>)}</ul>
              {part.hv && <p className="hv-warn">⚠ {t('hvWarn')}</p>}
              <p className="prelim">{t('prelim')}</p>
            </>
          )}
          <button className="btn primary wide"
            onClick={() => go('booking', { type: 'service', carId: car.id, part: part.id })}>
            {t('bookForPart')}
          </button>
        </aside>
      </div>
    </div>
  );
}
