import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes.js';
import usersRoutes from './routes/users.routes.js';
import vlogsRoutes from './routes/vlogs.routes.js';
import { UPLOADS_DIR } from './middleware/upload.js';

export function createApp() {
  const app = express();

  const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:5173';
  app.use(
    cors({
      origin: allowedOrigin,
      credentials: true,
    })
  );

  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  app.use('/uploads', express.static(UPLOADS_DIR));

  app.get('/api/health', (_req, res) => {
    const readyStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
    const dbState = readyStates[mongoose.connection.readyState] || 'unknown';
    res.status(200).json({
      status: 'ok',
      database: dbState,
    });
  });

  app.use('/api', (req, res, next) => {
    if (req.path === '/health') return next();
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        error: 'Baza de date MongoDB nu este conectată. Verifică MONGODB_URI în backend/.env.',
      });
    }
    next();
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/users', usersRoutes);
  app.use('/api/vlogs', vlogsRoutes);

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint-ul solicitat nu există.' });
  });

  app.use((err, _req, res, _next) => {
    if (err.name === 'ValidationError') {
      const firstMsg = Object.values(err.errors)[0]?.message || 'Date invalide.';
      return res.status(400).json({ error: firstMsg });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'ID invalid.' });
    }
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Înregistrarea există deja.' });
    }
    if (err.message && err.message.includes('Sunt acceptate doar')) {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ error: 'Fișierul depășește limita de 100 MB.' });
    }

    console.error('[API Error]', err);
    return res.status(500).json({ error: 'Eroare internă de server.' });
  });

  return app;
}
