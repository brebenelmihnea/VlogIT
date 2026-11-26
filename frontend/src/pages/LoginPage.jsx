import { useState } from 'react';
import { useApp } from '../context/useApp';
import { BackgroundArt } from '../components/BackgroundArt';
import { MailIcon, LockIcon } from '../components/Icons';

export function LoginPage({ navigate }) {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Te rugăm să completezi atât e-mailul, cât și parola.');
      return;
    }
    setSubmitting(true);
    const res = await login({ email, password });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/profile');
  };

  return (
    <div className="page page--auth">
      <BackgroundArt variant="auth" />

      <section className="auth-card auth-card--login">
        <h1 className="auth-card__title">Bine ai revenit influencer IT!</h1>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="underline-field">
            <span className="underline-field__icon">
              <MailIcon size={24} />
            </span>
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              aria-label="E-mail"
              required
            />
          </div>

          <div className="underline-field">
            <span className="underline-field__icon">
              <LockIcon size={24} />
            </span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              aria-label="Password"
              required
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn-auth-submit" disabled={submitting}>
            {submitting ? 'Se încarcă...' : 'Log in'}
          </button>
        </form>

        <div className="auth-card__links">
          <button
            type="button"
            className="auth-link auth-link--underline"
            onClick={() => navigate('/forgot-password')}
          >
            Forgot password
          </button>

          <p className="auth-switch">
            No account?{' '}
            <button
              type="button"
              className="auth-link auth-link--underline"
              onClick={() => navigate('/register')}
            >
              Press here to sign up.
            </button>
          </p>
        </div>
      </section>
    </div>
  );
}
