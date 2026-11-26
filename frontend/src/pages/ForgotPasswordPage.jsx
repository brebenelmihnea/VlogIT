import { useState } from 'react';
import { useApp } from '../context/useApp';
import { BackgroundArt } from '../components/BackgroundArt';
import { MailIcon, LockIcon } from '../components/Icons';

export function ForgotPasswordPage({ navigate }) {
  const { resetPassword } = useApp();
  const [email, setEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState('email');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (step === 'email') {
      if (!email.trim()) {
        setError('Te rugăm să introduci adresa de e-mail.');
        return;
      }
      setSubmitting(true);
      const res = await resetPassword({ email });
      setSubmitting(false);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setResetToken(res.resetToken || '');
      setStep('reset');
    } else if (step === 'reset') {
      if (newPassword.length < 6) {
        setError('Noua parolă trebuie să aibă cel puțin 6 caractere.');
        return;
      }
      setSubmitting(true);
      const res = await resetPassword({ email, resetToken, newPassword });
      setSubmitting(false);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setStep('done');
    }
  };

  return (
    <div className="page page--auth">
      <BackgroundArt variant="auth" />

      <section className="auth-card auth-card--forgot">
        <h1 className="auth-card__title auth-card__title--lg">Forgot password</h1>

        {step === 'done' ? (
          <div className="auth-success-box">
            <p>Parola ta a fost actualizată cu succes!</p>
            <button
              type="button"
              className="btn-auth-submit"
              onClick={() => navigate('/login')}
            >
              Mergi la Login
            </button>
          </div>
        ) : (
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
                disabled={step === 'reset'}
                aria-label="E-mail"
                required
              />
            </div>

            {step === 'reset' && (
              <div className="underline-field">
                <span className="underline-field__icon">
                  <LockIcon size={24} />
                </span>
                <input
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  aria-label="New Password"
                  required
                />
              </div>
            )}

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn-auth-submit" disabled={submitting}>
              {submitting ? 'Se trimite...' : step === 'email' ? 'Send' : 'Reset'}
            </button>
          </form>
        )}

        <div className="auth-card__links">
          <button
            type="button"
            className="auth-link auth-link--underline"
            onClick={() => navigate('/login')}
          >
            Înapoi la Login
          </button>
        </div>
      </section>
    </div>
  );
}
