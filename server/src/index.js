import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { pool } from './db.js';
import adminRoutes from './routes/admin.js';
import publicRoutes from './routes/public.js';

const app = express();
const PORT = Number(process.env.PORT || 4000);

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
  })
);

// Limite augmentée à 10 Mo pour accepter les images WebP/JPEG compressées de la galerie
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    return res.json({ ok: true, database: 'mysql' });
  } catch (err) {
    console.error('Healthcheck MySQL échoué:', err);
    return res.status(500).json({ ok: false, error: 'Connexion MySQL indisponible' });
  }
});

app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

app.listen(PORT, () => {
  console.log(`API MySQL DUO Formation démarrée sur http://localhost:${PORT}`);
});
