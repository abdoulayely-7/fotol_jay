# 📚 Documentation API Fotol Jay

## Vue d'ensemble

L'API Fotol Jay est une API REST moderne pour une plateforme de vente en ligne, construite avec Node.js, TypeScript et Prisma. Elle fournit des fonctionnalités complètes de gestion des utilisateurs, produits et catégories avec authentification JWT sécurisée.

**URL de base :** `http://localhost:3000`

**Documentation interactive :** `http://localhost:3000/api-docs`

## 🔐 Authentification

L'API utilise des tokens JWT stockés dans des cookies HTTP-only pour une sécurité renforcée.

### Inscription
```http
POST /auth/register
```

**Corps de la requête :**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+221771234567",
  "password": "SecurePass123!",
  "location": "Dakar, Plateau"
}
```

**Réponse (201) :**
```json
{
  "status": "success",
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+221771234567",
    "role": "VENDEUR",
    "location": "Dakar, Plateau",
    "isVIP": false,
    "createdAt": "2025-10-13T12:00:00.000Z"
  }
}
```

### Connexion
```http
POST /auth/login
```

**Corps de la requête :**
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePass123!"
}
```

**Réponse (200) :** Tokens définis dans les cookies HTTP-only

### Profil utilisateur
```http
GET /auth/profile
```

**Authentification requise :** Cookie `accessToken`

### Déconnexion
```http
POST /auth/logout
```

## 📦 Gestion des produits

### Créer un produit
```http
POST /products
```

**Authentification requise :** VENDEUR ou supérieur

**Corps de la requête :**
```json
{
  "title": "iPhone 15 Pro Max",
  "description": "Téléphone en excellent état",
  "price": 1500000,
  "condition": "NEW",
  "warrantyMonths": 12,
  "stock": 5,
  "location": "Dakar, Plateau",
  "categoryId": "uuid-category",
  "photos": ["data:image/jpeg;base64,..."],
  "isVIP": false
}
```

### Lister les produits
```http
GET /products?page=1&limit=20&search=iPhone&vip_only=false
```

**Paramètres de requête :**
- `page` : Numéro de page (défaut: 1)
- `limit` : Éléments par page (défaut: 20, max: 100)
- `search` : Recherche par titre/description
- `vip_only` : Produits VIP uniquement (défaut: false)

### Détails d'un produit
```http
GET /products/{id}
```

### Produits par catégorie
```http
GET /products/category/{categoryId}
```

### Produits par condition
```http
GET /products/condition/{condition}
```
Où `condition` peut être : `NEW`, `USED`, `REFURBISHED`

### Mettre à jour le stock
```http
PUT /products/{id}/stock
```

**Authentification requise :** Propriétaire du produit

**Corps de la requête :**
```json
{
  "stock": 10
}
```

## 🏷️ Gestion des catégories

### Créer une catégorie
```http
POST /categories
```

**Authentification requise :** ADMIN

**Corps de la requête :**
```json
{
  "name": "Électronique",
  "description": "Produits électroniques et gadgets"
}
```

### Lister les catégories
```http
GET /categories
```

### Détails d'une catégorie
```http
GET /categories/{id}
```

### Modifier une catégorie
```http
PUT /categories/{id}
```

**Authentification requise :** ADMIN

### Supprimer une catégorie
```http
DELETE /categories/{id}
```

**Authentification requise :** ADMIN

## 🛡️ Modération

### Produits en attente
```http
GET /products/moderator/pending
```

**Authentification requise :** MODERATOR ou ADMIN

### Approuver un produit
```http
PUT /products/{id}/approve
```

**Authentification requise :** MODERATOR ou ADMIN

### Rejeter un produit
```http
PUT /products/{id}/reject
```

**Authentification requise :** MODERATOR ou ADMIN

**Corps de la requête :**
```json
{
  "reason": "Contenu inapproprié"
}
```

## 🏥 Santé du système

### Vérification de santé
```http
GET /health
```

**Réponse :**
```json
{
  "status": "OK",
  "timestamp": "2025-10-13T12:00:00.000Z"
}
```

## 🔒 Rôles et autorisations

### VENDEUR
- Créer et gérer ses propres produits
- Modifier le stock de ses produits
- Consulter tous les produits validés

### MODERATOR
- Toutes les permissions VENDEUR
- Modérer les produits (approuver/rejeter)
- Consulter les produits en attente

### ADMIN
- Toutes les permissions MODERATOR
- Gérer les catégories (CRUD)
- Accès complet à toutes les fonctionnalités

## 📊 Codes de statut HTTP

- **200** : Succès
- **201** : Ressource créée
- **400** : Données invalides
- **401** : Non authentifié
- **403** : Accès refusé
- **404** : Ressource non trouvée
- **409** : Conflit (ressource existante)
- **500** : Erreur serveur

## 🔧 Format des réponses

### Réponse de succès
```json
{
  "status": "success",
  "data": { ... },
  "errors": []
}
```

### Réponse d'erreur
```json
{
  "status": "error",
  "data": null,
  "errors": [
    {
      "field": "email",
      "message": "Adresse email invalide",
      "code": "validation_error"
    }
  ]
}
```

## 🚀 Démarrage rapide

1. **Démarrer le serveur :**
   ```bash
   cd backend
   npm run dev
   ```

2. **Accéder à la documentation :**
   - Ouvrir `http://localhost:3000/api-docs`
   - Tester les endpoints directement depuis l'interface

3. **Premiers pas :**
   - Créer un compte utilisateur
   - Se connecter pour obtenir les tokens
   - Créer une catégorie (si admin)
   - Créer un produit
   - Tester les autres endpoints

## 📋 Contraintes et limitations

- **Images :** Maximum 3 photos par produit, format base64
- **Taille des fichiers :** Limite à 10MB par requête
- **Pagination :** Maximum 100 éléments par page
- **Authentification :** Tokens valides 15 minutes (access) / 7 jours (refresh)
- **Rôles :** Système hiérarchique VENDEUR < MODERATOR < ADMIN

## 🔧 Technologies utilisées

- **Backend :** Node.js, TypeScript, Express.js
- **Base de données :** MySQL avec Prisma ORM
- **Authentification :** JWT avec cookies HTTP-only
- **Stockage images :** Cloudinary
- **Validation :** Zod
- **Documentation :** Swagger/OpenAPI
- **Injection de dépendances :** tsyringe

---

*Pour une documentation interactive complète, consultez `http://localhost:3000/api-docs`*