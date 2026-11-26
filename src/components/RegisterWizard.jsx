import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';

// Registration with verification — a five-step wizard:
//   1) Basics: full name, email, Egyptian mobile, account role — strictly
//      validated, with duplicate email/phone rejected in place.
//   2) Mobile verification: a 4-digit code arrives as a text message
//      (shown on screen); the wrong code is rejected in place.
//   3) Email verification: a second 4-digit code, same pattern.
//   4) Password: live strength meter + a rules checklist + confirmation.
//   5) Review & terms: summary, agreement checkbox, then the account is
//      created already verified and signed in.
const ROLES = ['buyer', 'seller', 'dealer', 'center'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^01[0125][0-9]{8}$/;
const genCode = () => String(1000 + Math.floor(Math.random() * 9000));

export default function RegisterWizard() {
  const { t, register, isTaken, showToast } = useApp();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('buyer');
  const [phoneCode, setPhoneCode] = useState(null);
  const [emailCode, setEmailCode] = useState(null);
  const [codeIn, setCodeIn] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [err, setErr] = useState('');

  const STEPS = [t('wizBasics'), t('wizPhone'), t('wizEmail'), t('wizPassword'), t('wizReview')];

  const rules = useMemo(() => [
    { ok: pw.length >= 8, label: t('pwRuleLen') },
    { ok: /[A-Z]/.test(pw), label: t('pwRuleUpper') },
    { ok: /[a-z]/.test(pw), label: t('pwRuleLower') },
    { ok: /[0-9]/.test(pw), label: t('pwRuleDigit') },
    { ok: /[^A-Za-z0-9]/.test(pw), label: t('pwRuleSymbol') },
  ], [pw, t]);
  const score = rules.filter((r) => r.ok).length;
  const strengthLabel = score <= 2 ? t('pwWeak') : score === 3 ? t('pwFair') : score === 4 ? t('pwGood') : t('pwStrong');

  function submitBasics(e) {
    e.preventDefault();
    if (name.trim().split(/\s+/).filter(Boolean).length < 2) return setErr(t('nameErr'));
    if (!EMAIL_RE.test(email.trim())) return setErr(t('emailErr'));
    if (!PHONE_RE.test(phone.trim())) return setErr(t('phoneErr'));
    if (isTaken(email, phone)) return setErr(t('regErrDup'));
    setErr('');
    setCodeIn('');
    setPhoneCode(genCode());
    setStep(1);
  }

  function verifyPhone(e) {
    e.preventDefault();
    if (codeIn.trim() !== phoneCode) return setErr(t('wrongCode'));
    setErr('');
    setCodeIn('');
    setEmailCode(genCode());
    setStep(2);
  }

  function verifyEmail(e) {
    e.preventDefault();
    if (codeIn.trim() !== emailCode) return setErr(t('wrongCode'));
    setErr('');
    setStep(3);
  }

  function submitPassword(e) {
    e.preventDefault();
    if (score < 5) return setErr(t('pwWeak'));
    if (pw !== pw2) return setErr(t('pwMismatch'));
    setErr('');
    setStep(4);
  }

  function createAccount(e) {
    e.preventDefault();
    if (!agreed) return setErr(t('termsErr'));
    const res = register({
      name: { ar: name.trim(), en: name.trim() },
      email: email.trim(), phone: phone.trim(), password: pw, role, verified: true,
    });
    if (!res.ok) return setErr(t('regErrDup'));
    showToast(t('regOk'));
  }

  const codeStep = (kind) => {
    const isPhone = kind === 'phone';
    const code = isPhone ? phoneCode : emailCode;
    return (
      <form className="form" onSubmit={isPhone ? verifyPhone : verifyEmail}>
        <p className="muted">{isPhone ? t('codeToPhone') : t('codeToEmail')}</p>
        <div className="msg-bubble" role="note">
          <span className="msg-from">{isPhone ? t('msgFromSms') : t('msgFromEmail')}</span>
          <span className="msg-to ltr">{isPhone ? phone : email}</span>
          <p className="msg-body">
            {t('yourCodeIs')}: <strong className="msg-code ltr">{code}</strong>
          </p>
        </div>
        <label>{isPhone ? t('wizPhone') : t('wizEmail')}
          <input
            className="ltr code-input" inputMode="numeric" autoComplete="one-time-code"
            maxLength={4} value={codeIn}
            onChange={(e) => setCodeIn(e.target.value.replace(/[^0-9]/g, ''))}
            placeholder={t('codePh')} aria-label={t('codePh')}
          />
        </label>
        {err && <p className="form-err" role="alert">{err}</p>}
        <div className="card-actions">
          <button type="button" className="btn ghost" onClick={() => { setErr(''); setCodeIn(''); setStep(step - 1); }}>{t('back')}</button>
          <button type="submit" className="btn primary">{t('verifyBtn')}</button>
          <button
            type="button" className="btn ghost"
            onClick={() => {
              if (isPhone) setPhoneCode(genCode()); else setEmailCode(genCode());
              setCodeIn('');
              setErr('');
              showToast(t('codeResent'));
            }}
          >
            {t('resendCode')}
          </button>
        </div>
      </form>
    );
  };

  return (
    <div className="wizard">
      <ol className="stepper" aria-label="steps">
        {STEPS.map((label, i) => (
          <li key={label} className={i === step ? 'step active' : i < step ? 'step done' : 'step'}>
            <span className="step-dot" aria-hidden="true">{i < step ? '✓' : i + 1}</span>
            <span className="step-label">{label}</span>
          </li>
        ))}
      </ol>
      <div className="wiz-progress" aria-hidden="true">
        <span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>

      {step === 0 && (
        <form className="form" onSubmit={submitBasics}>
          <label>{t('fullName')}
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t('namePh')} autoComplete="name" />
          </label>
          <label>{t('email')}
            <input required type="email" className="ltr" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t('emailPh')} autoComplete="email" />
          </label>
          <label>{t('phone')}
            <input required className="ltr" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, '').slice(0, 11))} placeholder={t('phonePh')} autoComplete="tel" inputMode="tel" />
          </label>
          <label>{t('accountRole')}
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => <option key={r} value={r}>{t(`role_${r}`)}</option>)}
            </select>
          </label>
          {err && <p className="form-err" role="alert">{err}</p>}
          <button className="btn primary big" type="submit">{t('next')}</button>
        </form>
      )}

      {step === 1 && codeStep('phone')}
      {step === 2 && codeStep('email')}

      {step === 3 && (
        <form className="form" onSubmit={submitPassword}>
          <label>{t('password')}
            <input required type="password" className="ltr" value={pw} onChange={(e) => setPw(e.target.value)} placeholder={t('passwordPh')} autoComplete="new-password" />
          </label>
          <div className="pw-meter-wrap">
            <div className="row-between">
              <span className="muted">{t('pwStrength')}</span>
              <strong className={`pw-label s${score}`}>{pw ? strengthLabel : '—'}</strong>
            </div>
            <div className="pw-meter" aria-hidden="true"><span className={`s${score}`} style={{ width: `${(score / 5) * 100}%` }} /></div>
            <ul className="pw-rules">
              {rules.map((r) => (
                <li key={r.label} className={r.ok ? 'ok' : ''}>{r.ok ? '✓' : '○'} {r.label}</li>
              ))}
            </ul>
          </div>
          <label>{t('confirmPassword')}
            <input required type="password" className="ltr" value={pw2} onChange={(e) => setPw2(e.target.value)} autoComplete="new-password" />
          </label>
          {pw2 && pw !== pw2 && <p className="form-err" role="alert">{t('pwMismatch')}</p>}
          {err && <p className="form-err" role="alert">{err}</p>}
          <div className="card-actions">
            <button type="button" className="btn ghost" onClick={() => { setErr(''); setStep(2); }}>{t('back')}</button>
            <button type="submit" className="btn primary" disabled={score < 5}>{t('next')}</button>
          </div>
        </form>
      )}

      {step === 4 && (
        <form className="form" onSubmit={createAccount}>
          <h3 className="wiz-review-title">{t('reviewData')}</h3>
          <dl className="review-list">
            <div><dt>{t('fullName')}</dt><dd>{name.trim()}</dd></div>
            <div><dt>{t('email')}</dt><dd className="ltr">{email.trim()} ✓</dd></div>
            <div><dt>{t('phone')}</dt><dd className="ltr">{phone.trim()} ✓</dd></div>
            <div><dt>{t('accountRole')}</dt><dd>{t(`role_${role}`)}</dd></div>
          </dl>
          <label className="terms-row">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span>{t('termsAgree')}</span>
          </label>
          {err && <p className="form-err" role="alert">{err}</p>}
          <div className="card-actions">
            <button type="button" className="btn ghost" onClick={() => { setErr(''); setStep(3); }}>{t('back')}</button>
            <button type="submit" className="btn primary big">{t('createAccount')}</button>
          </div>
        </form>
      )}
    </div>
  );
}
