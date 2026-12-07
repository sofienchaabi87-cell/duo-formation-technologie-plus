import 'dotenv/config';
import mysql from 'mysql2/promise';

export const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'duo_formation',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4',
};

export const pool = mysql.createPool(dbConfig);

export const parseJsonField = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

export const mapProgramRow = (row) => ({
  id: row.id,
  title: row.title,
  category: row.category,
  duration: row.duration,
  format: row.format,
  nextDate: row.next_date,
  badge: row.badge,
  publicCible: row.public_cible,
  description: row.description,
  objectifs: parseJsonField(row.objectifs_json),
  programme: parseJsonField(row.programme_json),
  order: Number(row.sort_order ?? 0),
});

export const mapInscriptionRow = (row) => ({
  id: String(row.id),
  dossierNumber: row.dossier_number,
  profil: row.profil,
  nom: row.nom,
  prenom: row.prenom,
  entreprise: row.entreprise || '',
  fonction: row.fonction || '',
  nbParticipants: row.nb_participants || '1',
  telephone: row.telephone,
  email: row.email,
  programme: row.programme,
  formatSouhaite: row.format_souhaite,
  message: row.message || '',
  status: row.status,
  createdAt: Number(row.created_at_ms),
  createdDateStr: row.created_date_str,
});

export const mapMessageRow = (row) => ({
  id: String(row.id),
  nom: row.nom,
  email: row.email,
  telephone: row.telephone,
  sujet: row.sujet,
  message: row.message,
  status: row.status,
  createdAt: Number(row.created_at_ms),
  createdDateStr: row.created_date_str,
});

export const mapGalleryRow = (row) => ({
  id: String(row.id),
  title: row.title,
  caption: row.caption || '',
  category: row.category,
  dateLabel: row.date_label || '',
  imageUrl: row.image_url,
  createdAt: Number(row.created_at_ms),
});
