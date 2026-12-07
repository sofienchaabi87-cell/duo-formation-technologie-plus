import express from 'express';
import { mapGalleryRow, mapProgramRow, pool } from '../db.js';

const router = express.Router();

// GET /api/programs — Liste publique ordonnée du catalogue
router.get('/programs', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM programs ORDER BY sort_order ASC, created_at ASC'
    );
    return res.json(rows.map(mapProgramRow));
  } catch (err) {
    console.error('Erreur GET /api/programs:', err);
    return res.status(500).json({ error: 'Erreur lors de la récupération du catalogue.' });
  }
});

// GET /api/gallery — Photos publiques triées par date décroissante
router.get('/gallery', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM gallery_photos ORDER BY created_at_ms DESC, id DESC'
    );
    return res.json(rows.map(mapGalleryRow));
  } catch (err) {
    console.error('Erreur GET /api/gallery:', err);
    return res.status(500).json({ error: 'Erreur lors de la récupération de la galerie.' });
  }
});

// POST /api/inscriptions — Création d'une demande d'inscription ou devis
router.post('/inscriptions', async (req, res) => {
  try {
    const {
      profil = 'Entreprise',
      nom,
      prenom,
      entreprise = '',
      fonction = '',
      nbParticipants = '1',
      telephone,
      email,
      programme,
      formatSouhaite,
      message = '',
    } = req.body ?? {};

    if (!nom || !prenom || !telephone || !email || !programme || !formatSouhaite) {
      return res.status(400).json({ error: 'Veuillez renseigner tous les champs obligatoires.' });
    }

    const validProfil = profil === 'Particulier' ? 'Particulier' : 'Entreprise';
    const currentYear = new Date().getFullYear();
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const dossierNumber = `DUO-${currentYear}-${randomDigits}`;
    const createdAtMs = Date.now();
    const createdDateStr = new Date().toLocaleString('fr-TN');

    // Associe programme_id si le titre correspond exactement à un programme existant
    const [progMatches] = await pool.query('SELECT id FROM programs WHERE title = ? LIMIT 1', [
      programme,
    ]);
    const programmeId = progMatches[0]?.id ?? null;

    const [result] = await pool.query(
      `INSERT INTO inscriptions_devis (
        dossier_number, profil, nom, prenom, entreprise, fonction, nb_participants,
        telephone, email, programme_id, programme, format_souhaite, message,
        status, created_at_ms, created_date_str
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'En attente', ?, ?)`,
      [
        dossierNumber,
        validProfil,
        String(nom).trim(),
        String(prenom).trim(),
        String(entreprise).trim(),
        String(fonction).trim(),
        String(validProfil === 'Entreprise' ? nbParticipants || '1' : '1'),
        String(telephone).trim(),
        String(email).trim(),
        programmeId,
        String(programme).trim(),
        String(formatSouhaite).trim(),
        String(message).trim(),
        createdAtMs,
        createdDateStr,
      ]
    );

    return res.status(201).json({
      id: String(result.insertId),
      dossierNumber,
    });
  } catch (err) {
    console.error('Erreur POST /api/inscriptions:', err);
    return res.status(500).json({ error: "Erreur lors de l'enregistrement de la demande." });
  }
});

// POST /api/messages — Envoi d'un message de contact rapide
router.post('/messages', async (req, res) => {
  try {
    const { nom, email, telephone, sujet, message } = req.body ?? {};
    if (!nom || !email || !telephone || !sujet || !message) {
      return res.status(400).json({ error: 'Tous les champs du message sont obligatoires.' });
    }

    const createdAtMs = Date.now();
    const createdDateStr = new Date().toLocaleString('fr-TN');

    const [result] = await pool.query(
      `INSERT INTO contact_messages (
        nom, email, telephone, sujet, message, status, created_at_ms, created_date_str
      ) VALUES (?, ?, ?, ?, ?, 'Nouveau', ?, ?)`,
      [
        String(nom).trim(),
        String(email).trim(),
        String(telephone).trim(),
        String(sujet).trim(),
        String(message).trim(),
        createdAtMs,
        createdDateStr,
      ]
    );

    return res.status(201).json({ id: String(result.insertId) });
  } catch (err) {
    console.error('Erreur POST /api/messages:', err);
    return res.status(500).json({ error: "Erreur lors de l'envoi du message." });
  }
});

export default router;
