# Docker Setup pour Fotol Jay Backend

Ce guide explique comment utiliser Docker pour déployer l'application backend Fotol Jay.

## Prérequis

- Docker >= 20.10
- Docker Compose >= 2.0

## Démarrage rapide

1. **Naviguer vers le répertoire Docker :**
   ```bash
   cd backend/docker
   ```

2. **Démarrer les services :**
   ```bash
   docker-compose up -d
   ```

3. **Vérifier que les services sont opérationnels :**
   ```bash
   docker-compose ps
   ```

4. **Consulter les logs :**
   ```bash
   docker-compose logs -f backend
   ```

## Services

### MySQL Database
- **Port :** 3306
- **Base de données :** fotol_jay
- **Utilisateur :** fotol_user
- **Mot de passe :** fotol_password

### Backend API
- **Port :** 3000
- **Documentation API :** http://localhost:3000/api-docs
- **Endpoint santé :** http://localhost:3000/health

## Variables d'environnement

Les variables d'environnement suivantes sont configurées dans le docker-compose.yml :

```yaml
environment:
  NODE_ENV: production
  PORT: 3000
  DATABASE_URL: mysql://fotol_user:fotol_password@mysql:3306/fotol_jay
  JWT_SECRET: your-super-secret-jwt-key-change-in-production
  JWT_REFRESH_SECRET: your-super-secret-refresh-key-change-in-production
  CLOUDINARY_CLOUD_NAME: your-cloudinary-cloud-name
  CLOUDINARY_API_KEY: your-cloudinary-api-key
  CLOUDINARY_API_SECRET: your-cloudinary-api-secret
```

⚠️ **Important :** Changez les clés JWT et les informations Cloudinary pour la production !

## Commandes utiles

### Gestion des conteneurs

```bash
# Démarrer tous les services
docker-compose up -d

# Arrêter tous les services
docker-compose down

# Redémarrer un service spécifique
docker-compose restart backend

# Voir les logs
docker-compose logs -f

# Accéder au shell du conteneur backend
docker-compose exec backend sh

# Accéder au shell MySQL
docker-compose exec mysql mysql -u fotol_user -p fotol_jay
```

### Maintenance de la base de données

```bash
# Créer une sauvegarde de la base de données
docker-compose exec mysql mysqldump -u fotol_user -p fotol_jay > backup.sql

# Restaurer une sauvegarde
docker-compose exec -T mysql mysql -u fotol_user -p fotol_jay < backup.sql

# Appliquer les migrations Prisma
docker-compose exec backend npx prisma db push
```

### Développement

```bash
# Reconstruire l'image backend après modification du code
docker-compose build backend

# Démarrer en mode développement (avec hot reload)
docker-compose -f docker-compose.dev.yml up
```

## Structure des fichiers

```
backend/
├── Dockerfile              # Configuration Docker pour l'application
├── .dockerignore          # Fichiers à exclure du build
├── docker/
│   ├── docker-compose.yml # Configuration des services
│   └── README.md         # Ce fichier
└── src/                   # Code source de l'application
```

## Dépannage

### Problèmes courants

1. **Port déjà utilisé :**
   ```bash
   # Changer les ports dans docker-compose.yml
   ports:
     - "3001:3000"  # Port externe:interne
   ```

2. **Erreur de connexion à la base de données :**
   - Vérifier que le service MySQL est démarré : `docker-compose ps`
   - Consulter les logs MySQL : `docker-compose logs mysql`

3. **Erreur Prisma :**
   ```bash
   # Régénérer le client Prisma
   docker-compose exec backend npx prisma generate
   ```

4. **Permissions sur les volumes :**
   ```bash
   # Nettoyer les volumes
   docker-compose down -v
   docker-compose up -d
   ```

### Logs et debugging

```bash
# Logs de tous les services
docker-compose logs

# Logs du backend uniquement
docker-compose logs backend

# Logs avec suivi en temps réel
docker-compose logs -f backend

# Statistiques des conteneurs
docker stats
```

## Sécurité

- Utilisateur non-root dans le conteneur
- Variables d'environnement pour les secrets
- Réseau isolé entre les services
- Health checks configurés

## Performance

- Build multi-stage pour optimiser la taille de l'image
- Cache des dépendances Node.js
- Health checks pour la disponibilité des services
- Volumes pour la persistance des données MySQL