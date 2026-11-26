import crypto from 'node:crypto';
import { Router } from 'express';
import { User } from '../models/User.js';
import { signToken } from '../middleware/auth.js';

const router = Router();

router.post('/register', async (req, res, next) => {
  try {
    const { fullName, phone = '', email, password } = req.body || {};

    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'Numele, e-mailul și parola sunt obligatorii.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ error: 'Parola trebuie să aibă cel puțin 6 caractere.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ error: 'Există deja un cont cu această adresă de e-mail.' });
    }

    const user = await User.create({
      fullName: String(fullName).trim(),
      phone: String(phone).trim(),
      email: normalizedEmail,
      password: String(password),
    });

    const token = signToken(user);
    return res.status(201).json({
      message: 'Cont creat cu succes!',
      token,
      user: user.toSafeJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'E-mailul și parola sunt obligatorii.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'E-mail sau parolă incorectă.' });
    }

    const valid = await user.comparePassword(String(password));
    if (!valid) {
      return res.status(401).json({ error: 'E-mail sau parolă incorectă.' });
    }

    const token = signToken(user);
    return res.status(200).json({
      message: 'Autentificare reușită!',
      token,
      user: user.toSafeJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/forgot-password', async (req, res, next) => {
  try {
    const { email } = req.body || {};
    if (!email) {
      return res.status(400).json({ error: 'Te rugăm să introduci adresa de e-mail.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).json({ error: 'Nu există niciun cont asociat cu acest e-mail.' });
    }

    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 30 * 60 * 1000);
    await user.save();

    return res.status(200).json({
      message: 'Cererea de resetare a fost înregistrată. Poți seta o parolă nouă.',
      resetToken,
    });
  } catch (err) {
    return next(err);
  }
});

router.post('/reset-password', async (req, res, next) => {
  try {
    const { email, resetToken, newPassword } = req.body || {};
    if (!newPassword || String(newPassword).length < 6) {
      return res.status(400).json({ error: 'Noua parolă trebuie să aibă cel puțin 6 caractere.' });
    }

    let user = null;
    if (resetToken) {
      user = await User.findOne({
        resetPasswordToken: resetToken,
        resetPasswordExpires: { $gt: new Date() },
      }).select('+resetPasswordToken +resetPasswordExpires');
    } else if (email) {
      user = await User.findOne({
        email: String(email).trim().toLowerCase(),
      }).select('+resetPasswordToken +resetPasswordExpires');
    }

    if (!user) {
      return res.status(400).json({ error: 'Token de resetare invalid sau expirat.' });
    }

    user.password = String(newPassword);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;
    await user.save();

    return res.status(200).json({ message: 'Parola a fost resetată cu succes!' });
  } catch (err) {
    return next(err);
  }
});

export default router;
