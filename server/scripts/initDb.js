import bcrypt from 'bcryptjs';
import 'dotenv/config';
import fs from 'fs';
import mysql from 'mysql2/promise';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDatabase() {
  const host = process.env.DB_HOST || '127.0.0.1';
  const port = Number(process.env.DB_PORT || 3306);
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';
  const database = process.env.DB_NAME || 'duo_formation';

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@duoformationtechnologie.com.tn')
    .trim()
    .toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'DuoAdmin2026!';
  const adminName = process.env.ADMIN_NAME || 'Administrateur DUO Formation';

  const schemaSql = fs.readFileSync(path.resolve(__dirname, '../../database/schema.sql'), 'utf8');
  const seedSql = fs.readFileSync(path.resolve(__dirname, '../../database/seed.sql'), 'utf8');

  const conn = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
    charset: 'utf8mb4',
  });

  try {
    console.log(`Création du schéma MySQL (${database})...`);
    await conn.query(schemaSql);

    console.log('Insertion du catalogue initial...');
    await conn.query(seedSql);

    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await conn.query(
      `INSERT INTO \`${database}\`.admin_users (email, password_hash, full_name, role)
       VALUES (?, ?, ?, 'admin')
       ON DUPLICATE KEY UPDATE full_name = VALUES(full_name)`,
      [adminEmail, passwordHash, adminName]
    );

    console.log('Base de données MySQL initialisée avec succès !');
    console.log(`Compte admin prêt : ${adminEmail}`);
  } finally {
    await conn.end();
  }
}

initDatabase().catch((err) => {
  console.error('Erreur initialisation MySQL:', err);
  process.exit(1);
});
