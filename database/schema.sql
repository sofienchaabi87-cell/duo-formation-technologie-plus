-- ============================================================================
-- DUO Formation & Technologie Plus — Schéma MySQL 8.0+ / MariaDB 10.4+
-- Encodage UTF-8 complet (utf8mb4)
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `duo_formation`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `duo_formation`;

-- ----------------------------------------------------------------------------
-- 1. Comptes Administrateurs
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(150) NOT NULL DEFAULT 'Administrateur DUO',
  `role` ENUM('admin', 'editor') NOT NULL DEFAULT 'admin',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. Catalogue des Programmes (Séminaires, Formations Courtes, Conseil TFP)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `programs` (
  `id` VARCHAR(100) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `category` ENUM('Séminaires & Colloques', 'Formations Courte Durée', 'Assistance & Conseil') NOT NULL,
  `duration` VARCHAR(100) NOT NULL,
  `format` VARCHAR(180) NOT NULL,
  `next_date` VARCHAR(180) NOT NULL,
  `badge` VARCHAR(80) NOT NULL,
  `public_cible` TEXT NOT NULL,
  `description` TEXT NOT NULL,
  `objectifs_json` JSON NOT NULL,
  `programme_json` JSON NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_programs_category` (`category`),
  KEY `idx_programs_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. Inscriptions & Demandes de Devis
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `inscriptions_devis` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `dossier_number` VARCHAR(32) NOT NULL,
  `profil` ENUM('Entreprise', 'Particulier') NOT NULL DEFAULT 'Entreprise',
  `nom` VARCHAR(120) NOT NULL,
  `prenom` VARCHAR(120) NOT NULL,
  `entreprise` VARCHAR(200) NOT NULL DEFAULT '',
  `fonction` VARCHAR(150) NOT NULL DEFAULT '',
  `nb_participants` VARCHAR(20) NOT NULL DEFAULT '1',
  `telephone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `programme_id` VARCHAR(100) NULL DEFAULT NULL,
  `programme` VARCHAR(255) NOT NULL,
  `format_souhaite` VARCHAR(180) NOT NULL,
  `message` TEXT NULL,
  `status` ENUM('En attente', 'Devis envoyé', 'Confirmé', 'Annulé') NOT NULL DEFAULT 'En attente',
  `created_at_ms` BIGINT NOT NULL,
  `created_date_str` VARCHAR(64) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_inscriptions_dossier` (`dossier_number`),
  KEY `idx_inscriptions_status` (`status`),
  KEY `idx_inscriptions_created_ms` (`created_at_ms`),
  KEY `idx_inscriptions_programme_id` (`programme_id`),
  CONSTRAINT `fk_inscriptions_program`
    FOREIGN KEY (`programme_id`) REFERENCES `programs` (`id`)
    ON DELETE SET NULL
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. Messages de Contact & Assistance
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nom` VARCHAR(180) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `telephone` VARCHAR(50) NOT NULL,
  `sujet` VARCHAR(255) NOT NULL,
  `message` TEXT NOT NULL,
  `status` ENUM('Nouveau', 'Traité') NOT NULL DEFAULT 'Nouveau',
  `created_at_ms` BIGINT NOT NULL,
  `created_date_str` VARCHAR(64) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_messages_status` (`status`),
  KEY `idx_messages_created_ms` (`created_at_ms`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. Espace Galerie Photos
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `gallery_photos` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(255) NOT NULL,
  `caption` TEXT NULL,
  `category` ENUM('Séminaires', 'Formations', 'Ateliers', 'Événements') NOT NULL DEFAULT 'Séminaires',
  `date_label` VARCHAR(100) NULL DEFAULT '',
  `image_url` LONGTEXT NOT NULL,
  `created_at_ms` BIGINT NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_gallery_category` (`category`),
  KEY `idx_gallery_created_ms` (`created_at_ms`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
