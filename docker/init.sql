-- Initialisation de la base de données Fotol Jay
-- Ce fichier est exécuté automatiquement lors du premier démarrage du conteneur MySQL

-- Configuration des caractères UTF-8
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- Création de la base de données (si elle n'existe pas déjà)
CREATE DATABASE IF NOT EXISTS fotol_jay CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Utilisation de la base de données
USE fotol_jay;

-- Configuration des privilèges pour l'utilisateur de l'application
GRANT ALL PRIVILEGES ON fotol_jay.* TO 'fotol_user'@'%';
FLUSH PRIVILEGES;

-- Message de confirmation
SELECT 'Base de données Fotol Jay initialisée avec succès' AS status;