import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEMO_USERS } from '../data/seed';
import RegisterWizard from '../components/RegisterWizard';

// Login-first entry (product decision, Nov 2026): the whole site sits
// behind this gate. Two tabs — sign in / create account. Sign-in accepts
// an email OR an Egyptian mobile number plus the password. Creating an
// account runs the five-step verification wizard (RegisterWizard): basics,
// mobile code, email code, strong password, review & terms — and the new
// account is created already verified.
//
// Below the form: one-tap quick sign-in with the five ready accounts —
// exactly one per role (buyer, seller, dealer, center, admin), each
// labelled with its role and its name. The account you sign in with IS
// your role everywhere in the site.
export default function Login() {
  const { t, L, login, loginDemo, showToast } = useApp();
  const [tab, setTab] = useState('login');
  const [identifier, setIdentifier] = useState('sara@demo.com');
  const [password, setPassword] = useState('demo123');
  const [loginErr, setLoginErr] = useState('');

  function submitLogin(e) {
    e.preventDefault();
    const ok = login(identifier, password);
    if (!ok) {
      setLoginErr(t('loginErr'));
      return;
    }
    setLoginErr('');
    showToast(t('welcomeBack'));
  }

  return (
    <div className="login-page">
      <div className="login-hero">
        <span className="brand-mark big-mark" aria-hidden="true">⚡</span>
        <h1>{t('loginTitle')}</h1>
        <p className="muted">{t('loginSub')}</p>
      </div>

      <div className="auth-card">
        <div className="auth-tabs" role="tablist" aria-label="auth">
          <button role="tab" aria-selected={tab === 'login'} className={tab === 'login' ? 'auth-tab active' : 'auth-tab'} onClick={() => setTab('login')}>
            {t('loginTab')}
          </button>
          <button role="tab" aria-selected={tab === 'register'} className={tab === 'register' ? 'auth-tab active' : 'auth-tab'} onClick={() => setTab('register')}>
            {t('registerTab')}
          </button>
        </div>

        {tab === 'login' ? (
          <form className="form" onSubmit={submitLogin}>
            <label>{t('identifier')}
              <input
                className="ltr" value={identifier} onChange={(e) => setIdentifier(e.target.value)}
                placeholder={t('identifierPh')} autoComplete="username" required
              />
            </label>
            <label>{t('password')}
              <input
                type="password" className="ltr" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder={t('passwordPh')} autoComplete="current-password" required
              />
            </label>
            {loginErr && <p className="form-err" role="alert">{loginErr}</p>}
            <button className="btn primary big" type="submit">{t('loginBtn')}</button>
          </form>
        ) : (
          <RegisterWizard />
        )}
      </div>

      <div className="demo-box">
        <p className="tiny-label">{t('demoLogin')}</p>
        <div className="demo-btns">
          {DEMO_USERS.map((u) => (
            <button key={u.id} className="btn ghost small" onClick={() => loginDemo(u.role)}>
              {t(`role_${u.role}`)} — {L(u.name)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
