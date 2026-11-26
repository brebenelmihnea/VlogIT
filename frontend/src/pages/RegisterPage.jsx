import { useState } from 'react';
import { useApp } from '../context/useApp';
import { BackgroundArt } from '../components/BackgroundArt';
import { PersonIcon, PhoneIcon, MailIcon, LockIcon } from '../components/Icons';

export function RegisterPage({ navigate }) {
  const { register } = useApp();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !phone.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Toate câmpurile sunt obligatorii.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Te rugăm să introduci o adresă de e-mail validă.');
      return;
    }
    if (password.length < 6) {
      setError('Parola trebuie să aibă cel puțin 6 caractere.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Parolele nu coincid.');
      return;
    }

    setSubmitting(true);
    const res = await register({ fullName, phone, email, password });
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/login');
  };

  return (
    <div className="page page--auth">
      <BackgroundArt variant="auth" />

      <section className="auth-card auth-card--register">
        <h1 className="auth-card__title auth-card__title--wide">
          Pregatit sa devii influencer IT?
        </h1>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="underline-field">
            <span className="underline-field__icon">
              <PersonIcon size={24} />
            </span>
            <input
              type="text"
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              aria-label="Full name"
              required
            />
          </div>

          <div className="underline-field">
            <span className="underline-field__icon">
              <PhoneIcon size={22} />
            </span>
            <input
              type="tel"
              placeholder="Telephone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
              aria-label="Telephone"
              required
            />
          </div>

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
              autoComplete="new-password"
              aria-label="Password"
              required
            />
          </div>

          <div className="underline-field">
            <span className="underline-field__icon">
              <LockIcon size={24} />
            </span>
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              aria-label="Confirm Password"
              required
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn-auth-submit" disabled={submitting}>
            {submitting ? 'Se creează...' : 'Sign up'}
          </button>
        </form>

        <div className="auth-card__links">
          <p className="auth-switch">
            Ai deja cont?{' '}
            <button
              type="button"
              className="auth-link auth-link--underline"
              onClick={() => navigate('/login')}
            >
              Apasă aici pentru Login.
            </button>
          </p>
        </div>
      </section>
    </div>
  );
}
