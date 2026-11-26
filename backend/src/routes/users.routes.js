import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { User } from '../models/User.js';
import { Vlog } from '../models/Vlog.js';

const router = Router();

router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const vlogs = await Vlog.find({ creator: req.user._id }).sort({ createdAt: -1 });
    return res.status(200).json({
      user: req.user.toSafeJSON(),
      vlogs: vlogs.map((v) => v.toClientJSON()),
    });
  } catch (err) {
    return next(err);
  }
});

router.put('/me', requireAuth, upload.single('avatar'), async (req, res, next) => {
  try {
    const { fullName, email, phone, avatar } = req.body || {};
    const user = req.user;

    if (email) {
      const normalized = String(email).trim().toLowerCase();
      if (normalized !== user.email) {
        const taken = await User.findOne({ email: normalized, _id: { $ne: user._id } });
        if (taken) {
          return res.status(409).json({ error: 'Această adresă de e-mail este deja folosită.' });
        }
        user.email = normalized;
      }
    }

    let nameChanged = false;
    if (typeof fullName === 'string' && fullName.trim()) {
      user.fullName = fullName.trim();
      nameChanged = true;
    }

    if (typeof phone === 'string') {
      user.phone = phone.trim();
    }

    if (req.file) {
      user.avatar = `/uploads/${req.file.filename}`;
    } else if (typeof avatar === 'string') {
      user.avatar = avatar;
    }

    await user.save();

    if (nameChanged) {
      await Vlog.updateMany(
        { creator: user._id },
        { $set: { creatorName: user.fullName } }
      );
    }

    return res.status(200).json({
      message: 'Profilul a fost actualizat!',
      user: user.toSafeJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
