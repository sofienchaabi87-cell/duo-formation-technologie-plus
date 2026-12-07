import bcrypt from 'bcryptjs';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  mapGalleryRow,
  mapInscriptionRow,
  mapMessageRow,
  mapProgramRow,
  pool,
} from '../db.js';
import { requireAdminAuth, signAdminToken } from '../middleware/auth.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const VALID_INSCRIPTION_STATUSES = ['En attente', 'Devis envoyé', 'Confirmé', 'Annulé'];
const VALID_MESSAGE_STATUSES = ['Nouveau', 'Traité'];
const VALID_PROGRAM_CATEGORIES = [
  'Séminaires & Colloques',
  'Formations Courte Durée',
  'Assistance & Conseil',
];
const VALID_GALLERY_CATEGORIES = ['Séminaires', 'Formations', 'Ateliers', 'Événements'];

// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis.' });
    }

    const [rows] = await pool.query('SELECT * FROM admin_users WHERE email = ? LIMIT 1', [
      String(email).trim().toLowerCase(),
    ]);
    const user = rows[0];
    if (!user) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    const valid = await bcrypt.compare(String(password), user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    const token = signAdminToken(user);
    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.full_name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Erreur POST /api/admin/login:', err);
    return res.status(500).json({ error: 'Erreur lors de la connexion administrateur.' });
  }
});

// Toutes les routes ci-dessous exigent un JWT valide
router.use(requireAdminAuth);

// GET /api/admin/me
router.get('/me', (req, res) => {
  return res.json({ user: req.adminUser });
});

// ============================================================================
// INSCRIPTIONS & DEVIS
// ============================================================================
router.get('/inscriptions', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM inscriptions_devis ORDER BY created_at_ms DESC, id DESC'
    );
    return res.json(rows.map(mapInscriptionRow));
  } catch (err) {
    console.error('Erreur GET /api/admin/inscriptions:', err);
    return res.status(500).json({ error: 'Erreur lecture inscriptions.' });
  }
});

router.patch('/inscriptions/:id/status', async (req, res) => {
  try {
    const { status } = req.body ?? {};
    if (!VALID_INSCRIPTION_STATUSES.includes(status)) {
      return res.status(400).json({ error: 'Statut invalide.' });
    }
    const [result] = await pool.query('UPDATE inscriptions_devis SET status = ? WHERE id = ?', [
      status,
      req.params.id,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Dossier introuvable.' });
    }
    return res.json({ ok: true, status });
  } catch (err) {
    console.error('Erreur PATCH /api/admin/inscriptions/:id/status:', err);
    return res.status(500).json({ error: 'Erreur mise à jour statut.' });
  }
});

router.delete('/inscriptions/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM inscriptions_devis WHERE id = ?', [req.params.id]);
    return res.json({ ok: true });
  } catch (err) {
    console.error('Erreur DELETE /api/admin/inscriptions/:id:', err);
    return res.status(500).json({ error: 'Erreur suppression dossier.' });
  }
});

// ============================================================================
// MESSAGES
// ============================================================================
router.get('/messages', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM contact_messages ORDER BY created_at_ms DESC, id DESC'
    );
    return res.json(rows.map(mapMessageRow));
  } catch (err) {
    console.error('Erreur GET /api/admin/messages:', err);
    return res.status(500).json({ error: 'Erreur lecture messages.' });
  }
});

router.patch('/messages/:id/status', async (req, res) => {
  try {
    const { status } = req.body ?? {};
    if (!VALID_MESSAGE_STATUSES.includes(status)) {
      return res.status(400).json({ error: 'Statut invalide.' });
    }
    const [result] = await pool.query('UPDATE contact_messages SET status = ? WHERE id = ?', [
      status,
      req.params.id,
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Message introuvable.' });
    }
    return res.json({ ok: true, status });
  } catch (err) {
    console.error('Erreur PATCH /api/admin/messages/:id/status:', err);
    return res.status(500).json({ error: 'Erreur mise à jour message.' });
  }
});

router.delete('/messages/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
    return res.json({ ok: true });
  } catch (err) {
    console.error('Erreur DELETE /api/admin/messages/:id:', err);
    return res.status(500).json({ error: 'Erreur suppression message.' });
  }
});

// ============================================================================
// FORMATIONS & SÉMINAIRES (CATALOGUE)
// ============================================================================
router.get('/programs', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM programs ORDER BY sort_order ASC, created_at ASC');
    return res.json(rows.map(mapProgramRow));
  } catch (err) {
    console.error('Erreur GET /api/admin/programs:', err);
    return res.status(500).json({ error: 'Erreur lecture catalogue.' });
  }
});

router.put('/programs/reorder', async (req, res) => {
  const { items } = req.body ?? {};
  if (!Array.isArray(items)) {
    return res.status(400).json({ error: 'Liste items requise.' });
  }
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    for (const item of items) {
      await conn.query('UPDATE programs SET sort_order = ? WHERE id = ?', [
        Number(item.order ?? 0),
        String(item.id),
      ]);
    }
    await conn.commit();
    return res.json({ ok: true });
  } catch (err) {
    await conn.rollback();
    console.error('Erreur PUT /api/admin/programs/reorder:', err);
    return res.status(500).json({ error: 'Erreur réorganisation catalogue.' });
  } finally {
    conn.release();
  }
});

router.post('/programs/reset', async (_req, res) => {
  try {
    const seedPath = path.resolve(__dirname, '../../../database/seed.sql');
    const sql = fs.readFileSync(seedPath, 'utf8');
    // Exécute les statements INSERT du seed sans USE si déjà connecté à dbConfig.database
    const statements = sql
      .split(/;\s*\r?\n/)
      .map((s) => s.trim())
      .filter(
        (s) =>
          s &&
          !s.startsWith('--') &&
          !s.toUpperCase().startsWith('USE ') &&
          s.includes('INTO `programs`')
      );

    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      await conn.query('DELETE FROM programs');
      for (const stmt of statements) {
        await conn.query(stmt);
      }
      await conn.commit();
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }

    const [rows] = await pool.query('SELECT * FROM programs ORDER BY sort_order ASC');
    return res.json(rows.map(mapProgramRow));
  } catch (err) {
    console.error('Erreur POST /api/admin/programs/reset:', err);
    return res.status(500).json({ error: 'Impossible de restaurer le catalogue par défaut.' });
  }
});

router.put('/programs/:id', async (req, res) => {
  try {
    const p = req.body ?? {};
    const id = req.params.id;
    if (!p.title || !VALID_PROGRAM_CATEGORIES.includes(p.category)) {
      return res.status(400).json({ error: 'Données de programme invalides.' });
    }

    await pool.query(
      `INSERT INTO programs (
        id, title, category, duration, format, next_date, badge,
        public_cible, description, objectifs_json, programme_json, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        title = VALUES(title),
        category = VALUES(category),
        duration = VALUES(duration),
        format = VALUES(format),
        next_date = VALUES(next_date),
        badge = VALUES(badge),
        public_cible = VALUES(public_cible),
        description = VALUES(description),
        objectifs_json = VALUES(objectifs_json),
        programme_json = VALUES(programme_json),
        sort_order = VALUES(sort_order)`,
      [
        id,
        String(p.title).trim(),
        p.category,
        String(p.duration || '').trim(),
        String(p.format || '').trim(),
        String(p.nextDate || '').trim(),
        String(p.badge || '').trim(),
        String(p.publicCible || '').trim(),
        String(p.description || '').trim(),
        JSON.stringify(Array.isArray(p.objectifs) ? p.objectifs : []),
        JSON.stringify(Array.isArray(p.programme) ? p.programme : []),
        Number(p.order ?? 0),
      ]
    );

    const [rows] = await pool.query('SELECT * FROM programs WHERE id = ? LIMIT 1', [id]);
    return res.json(mapProgramRow(rows[0]));
  } catch (err) {
    console.error('Erreur PUT /api/admin/programs/:id:', err);
    return res.status(500).json({ error: 'Erreur sauvegarde programme.' });
  }
});

router.delete('/programs/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM programs WHERE id = ?', [req.params.id]);
    return res.json({ ok: true });
  } catch (err) {
    console.error('Erreur DELETE /api/admin/programs/:id:', err);
    return res.status(500).json({ error: 'Erreur suppression programme.' });
  }
});

// ============================================================================
// GALERIE PHOTOS
// ============================================================================
router.post('/gallery', async (req, res) => {
  try {
    const { title, category = 'Séminaires', dateLabel = '', caption = '', imageUrl } = req.body ?? {};
    if (!title || !imageUrl || !VALID_GALLERY_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: 'Titre, catégorie et image sont requis.' });
    }
    const createdAtMs = Date.now();
    const [result] = await pool.query(
      `INSERT INTO gallery_photos (title, caption, category, date_label, image_url, created_at_ms)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        String(title).trim(),
        String(caption).trim(),
        category,
        String(dateLabel).trim(),
        String(imageUrl).trim(),
        createdAtMs,
      ]
    );
    const [rows] = await pool.query('SELECT * FROM gallery_photos WHERE id = ? LIMIT 1', [
      result.insertId,
    ]);
    return res.status(201).json(mapGalleryRow(rows[0]));
  } catch (err) {
    console.error('Erreur POST /api/admin/gallery:', err);
    return res.status(500).json({ error: "Erreur lors de l'ajout de la photo." });
  }
});

router.delete('/gallery/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM gallery_photos WHERE id = ?', [req.params.id]);
    return res.json({ ok: true });
  } catch (err) {
    console.error('Erreur DELETE /api/admin/gallery/:id:', err);
    return res.status(500).json({ error: 'Erreur suppression photo.' });
  }
});

export default router;
