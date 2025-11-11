# API Backend Fotol Jay

Une API REST moderne pour la plateforme Fotol Jay, construite avec Node.js, TypeScript, Express et Prisma.

## 🚀 Technologies utilisées

- **Node.js** - Runtime JavaScript
- **TypeScript** - Typage statique
- **Express.js** - Framework web
- **Prisma** - ORM pour base de données
- **Postgres** - Base de données
- **Zod** - Validation des données
- **JWT** - Authentification
- **bcrypt** - Hashage des mots de passe
- **Cloudinary** - Stockage des images
- **cookie-parser** - Gestion des cookies HTTP-only

## 📋 Prérequis

- Node.js >= 18
- Postgres >= 8.0
- Compte Cloudinary (pour l'upload d'images)

## 🛠️ Installation

1. **Cloner le repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configuration de l'environnement**
   Créer un fichier `.env` à la racine :
   ```env
   # Base de données
   DATABASE_URL="Postgres://user:password@localhost:3306/fotol_jay"

   # JWT
   JWT_SECRET="votre-secret-jwt-très-long-et-complexe"
   JWT_REFRESH_SECRET="votre-refresh-secret-encore-plus-long"

   # Cloudinary
   CLOUDINARY_CLOUD_NAME="votre-cloud-name"
   CLOUDINARY_API_KEY="votre-api-key"
   CLOUDINARY_API_SECRET="votre-api-secret"

   # Environnement
   NODE_ENV="development"
   PORT=3000
   ```

4. **Configuration de la base de données**
   ```bash
   # Générer le client Prisma
   npx prisma generate

   # Appliquer les migrations
   npx prisma db push
   ```

5. **Démarrer le serveur**
   ```bash
   # Mode développement
   npm run dev

   # Mode production
   npm run build
   npm start
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:3000
```

### Format de réponse

Toutes les réponses suivent ce format standardisé :

**Succès :**
```json
{
  "status": "success",
  "data": { ... },
  "errors": []
}
```

**Erreur :**
```json
{
  "status": "error",
  "data": null,
  "errors": [
    {
      "field": "nom_du_champ",
      "message": "Message d'erreur",
      "code": "code_erreur"
    }
  ]
}
```

---

## 🔐 Authentification

L'API utilise des tokens JWT stockés dans des cookies HTTP-only pour une sécurité renforcée.

### Inscription

**POST** `/auth/register`

**Body :**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "771234567",
  "password": "motdepasse123"
}
```

**Réponse (201) :**
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "771234567",
    "role": "USER",
    "isVIP": false,
    "createdAt": "2025-10-12T20:00:00.000Z"
  },
  "errors": []
}
```

### Connexion

**POST** `/auth/login`

**Body :**
```json
{
  "email": "john@example.com",
  "password": "motdepasse123"
}
```

**Réponse (200) :**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "771234567",
      "role": "USER",
      "isVIP": false
    }
  },
  "errors": []
}
```

**Cookies définis :**
- `accessToken` : Token d'accès (15 minutes)
- `refreshToken` : Token de rafraîchissement (7 jours)

### Profil utilisateur

**GET** `/auth/profile`

**Headers :**
```
Cookie: accessToken=<token>
```

**Réponse (200) :**
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "771234567",
    "role": "USER",
    "isVIP": false,
    "createdAt": "2025-10-12T20:00:00.000Z",
    "updatedAt": "2025-10-12T20:00:00.000Z"
  },
  "errors": []
}
```

### Déconnexion

**POST** `/auth/logout`

**Headers :**
```
Cookie: accessToken=<token>
```

**Réponse (200) :**
```json
{
  "status": "success",
  "data": {
    "message": "Déconnexion réussie"
  },
  "errors": []
}
```

---

## 📦 Produits

### Créer un produit

**POST** `/products`

**Headers :**
```
Cookie: accessToken=<token>
Content-Type: application/json
```

**Body :**
```json
{
  "title": "iPhone 15 Pro",
  "description": "Téléphone neuf en excellent état",
  "photos": [
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
  ],
  "isVIP": false
}
```

**Réponse (201) :**
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "title": "iPhone 15 Pro",
    "description": "Téléphone neuf en excellent état",
    "status": "PENDING",
    "isVip": false,
    "photos": [
      {
        "id": "uuid",
        "url": "https://res.cloudinary.com/.../image.jpg",
        "publicId": "fotol_jay/uuid"
      }
    ],
    "createdAt": "2025-10-12T20:00:00.000Z"
  },
  "errors": []
}
```

### Lister les produits

**GET** `/products`

**Réponse (200) :**
```json
{
  "status": "success",
  "data": [
    {
      "id": "uuid",
      "title": "iPhone 15 Pro",
      "description": "Téléphone neuf",
      "status": "VALIDATED",
      "isVip": false,
      "photos": [
        {
          "id": "uuid",
          "url": "https://res.cloudinary.com/.../image.jpg"
        }
      ],
      "owner": {
        "id": "uuid",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2025-10-12T20:00:00.000Z"
    }
  ],
  "errors": []
}
```

### Détails d'un produit

**GET** `/products/:id`

**Paramètres :**
- `id` : UUID du produit

**Réponse (200) :**
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "title": "iPhone 15 Pro",
    "description": "Téléphone neuf",
    "status": "VALIDATED",
    "isVip": false,
    "photos": [
      {
        "id": "uuid",
        "url": "https://res.cloudinary.com/.../image.jpg"
      }
    ],
    "owner": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "createdAt": "2025-10-12T20:00:00.000Z"
  },
  "errors": []
}
```

---

## 🏥 Santé du serveur

### Vérification de santé

**GET** `/health`

**Réponse (200) :**
```json
{
  "status": "OK",
  "timestamp": "2025-10-12T20:00:00.000Z"
}
```

---

## 🔒 Sécurité

- **Authentification JWT** avec tokens HTTP-only
- **Hashage des mots de passe** avec bcrypt
- **Validation des données** avec Zod
- **Protection CSRF** avec SameSite cookies
- **Upload sécurisé** des images via Cloudinary

## 📁 Structure du projet

```
src/
├── controllers/          # Contrôleurs de l'API
│   ├── product.controller.ts
│   └── user.controller.ts
├── middleware/           # Middlewares Express
│   └── authMiddleware.ts
├── repositories/         # Couche d'accès aux données
│   ├── IProductRepository.ts
│   ├── IProductRepository.ts
│   ├── product.repository.ts
│   └── user.repository.ts
├── routes/               # Définition des routes
│   ├── product.routes.ts
│   └── user.routes.ts
├── schemas/              # Validation des données
│   ├── product.schema.ts
│   └── user.schema.ts
├── service/              # Logique métier
│   ├── IProductService.ts
│   ├── IUserService.ts
│   ├── product.service.ts
│   └── user.service.ts
├── utils/                # Utilitaires
│   ├── cloudinary.service.ts
│   ├── ResponseHandler.ts
│   ├── TokenUtils.ts
│   └── UplaodImage.ts
├── prisma/
│   └── client.ts         # Client Prisma
├── server.ts             # Point d'entrée de l'application
└── index.ts
```

## 🧪 Tests

```bash
# Tests unitaires
npm test

# Tests d'intégration
npm run test:integration
```

## 📈 Déploiement

1. **Build de production**
   ```bash
   npm run build
   ```

2. **Variables d'environnement de production**
   ```env
   NODE_ENV=production
   DATABASE_URL="Postgres://prod-user:prod-pass@prod-host:3306/fotol_jay"
   ```

3. **Démarrage en production**
   ```bash
   npm start
   ```

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe de développement

---

**Fotol Jay** - Plateforme de vente en ligne moderne et sécurisée.# fotol_jay
