# Endpoints Produits

## Vue d'ensemble
Les endpoints produits permettent de gérer les produits dans l'application. Ils incluent la création, la récupération de tous les produits et la récupération d'un produit spécifique par ID.

## Endpoints Disponibles

### 1. Créer un Produit
- **Méthode**: `POST`
- **URL**: `/products`
- **Authentification**: Requise (middleware `AuthMiddleware.authenticate`)
- **Description**: Crée un nouveau produit avec 1 à 3 photos.

#### Corps de la Requête (JSON)
```json
{
  "title": "string (3-100 caractères)",
  "description": "string (5-1000 caractères)",
  "price": "number (prix positif, max 999999.99)",
  "condition": "string (NEW | USED | REFURBISHED)",
  "warrantyMonths": "number (optionnel, 0-120 mois)",
  "stock": "number (1-9999, défaut 1)",
  "location": "string (2-100 caractères)",
  "categoryId": "string (UUID de la catégorie)",
  "photos": ["string (base64 des photos prises avec l'appareil)", "..."],
  "isVIP": "boolean (optionnel)"
}
```

**Note sur les Photos**: Les photos doivent être prises avec votre appareil photo et converties en base64. Chaque photo doit être une chaîne base64 valide commençant par `data:image/jpeg;base64,` ou `data:image/png;base64,`.

#### Réponse de Succès (201)
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "price": "number",
    "condition": "NEW | USED | REFURBISHED",
    "warrantyMonths": "number | null",
    "stock": "number",
    "location": "string",
    "categoryId": "string",
    "status": "PENDING",
    "publishedAt": null,
    "ownerId": "string",
    "photos": [
      {
        "id": "string",
        "url": "string",
        "publicId": "string",
        "productId": "string",
        "createdAt": "DateTime"
      }
    ],
    "views": 0,
    "isVip": false,
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
}
```

#### Erreurs Possibles
- **400**: Données invalides (validation Zod)
- **401**: Non authentifié
- **500**: Erreur serveur

### 2. Récupérer Tous les Produits
- **Méthode**: `GET`
- **URL**: `/products`
- **Authentification**: Non requise
- **Description**: Récupère tous les produits validés, avec priorité aux produits VIP.

#### Réponse de Succès (200)
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "status": "VALIDATED",
      "publishedAt": "DateTime",
      "ownerId": "string",
      "owner": {
        "id": "string",
        "name": "string",
        "email": "string",
        "phone": "string",
        "role": "USER|ADMIN|MODERATOR",
        "isVIP": false,
        "vipExpiry": null,
        "createdAt": "DateTime",
        "updatedAt": "DateTime"
      },
      "photos": [
        {
          "id": "string",
          "url": "string",
          "publicId": "string",
          "productId": "string",
          "createdAt": "DateTime"
        }
      ],
      "views": 0,
      "isVip": false,
      "createdAt": "DateTime",
      "updatedAt": "DateTime"
    }
  ]
}
```

#### Erreurs Possibles
- **500**: Erreur serveur

### 3. Récupérer un Produit par ID
- **Méthode**: `GET`
- **URL**: `/products/:id`
- **Authentification**: Non requise
- **Description**: Récupère un produit spécifique par son ID.

#### Paramètres d'URL
- `id`: string (UUID du produit)

#### Réponse de Succès (200)
```json
{
  "success": true,
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "status": "VALIDATED",
    "publishedAt": "DateTime",
    "ownerId": "string",
    "owner": {
      "id": "string",
      "name": "string",
      "email": "string",
      "phone": "string",
      "role": "USER|ADMIN|MODERATOR",
      "isVIP": false,
      "vipExpiry": null,
      "createdAt": "DateTime",
      "updatedAt": "DateTime"
    },
    "photos": [
      {
        "id": "string",
        "url": "string",
        "publicId": "string",
        "productId": "string",
        "createdAt": "DateTime"
      }
    ],
    "views": 0,
    "isVip": false,
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
}
```

#### Erreurs Possibles
- **400**: ID invalide
- **404**: Produit non trouvé
- **500**: Erreur serveur

## Modèles de Données

### Product
```typescript
{
  id: string;
  title: string;
  description: string;
  price: number;
  condition: 'NEW' | 'USED' | 'REFURBISHED';
  warrantyMonths?: number;
  stock: number;
  location: string;
  categoryId: string;
  category: Category;
  status: 'PENDING' | 'VALIDATED' | 'REJECTED' | 'DELETED';
  publishedAt?: DateTime;
  ownerId: string;
  owner: User;
  photos: Photo[];
  views: number;
  isVip: boolean;
  createdAt: DateTime;
  updatedAt: DateTime;
}
```

### Category
```typescript
{
  id: string;
  name: string;
  description?: string;
  createdAt: DateTime;
  updatedAt: DateTime;
}
```

### Photo
```typescript
{
  id: string;
  url: string;
  publicId?: string;
  productId: string;
  product: Product;
  createdAt: DateTime;
}
```

### User
```typescript
{
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'USER' | 'ADMIN' | 'MODERATOR';
  isVIP: boolean;
  vipExpiry?: DateTime;
  products: Product[];
  createdAt: DateTime;
  updatedAt: DateTime;
}
```

## Nouveaux Endpoints Disponibles

### 4. Récupérer les Produits par Catégorie
- **Méthode**: `GET`
- **URL**: `/products/category/:categoryId`
- **Authentification**: Non requise
- **Description**: Récupère tous les produits validés d'une catégorie spécifique

#### Paramètres d'URL
- `categoryId`: string (UUID de la catégorie)

#### Réponse de Succès (200)
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "price": "number",
      "condition": "NEW | USED | REFURBISHED",
      "warrantyMonths": "number | null",
      "stock": "number",
      "location": "string",
      "categoryId": "string",
      "category": {
        "id": "string",
        "name": "string",
        "description": "string | null"
      },
      "status": "VALIDATED",
      "owner": {
        "id": "string",
        "name": "string",
        "email": "string",
        "phone": "string",
        "role": "VENDEUR | ADMIN | MODERATOR",
        "isVIP": false
      },
      "photos": [...],
      "isVip": false
    }
  ]
}
```

### 5. Récupérer les Produits par Condition
- **Méthode**: `GET`
- **URL**: `/products/condition/:condition`
- **Authentification**: Non requise
- **Description**: Récupère tous les produits validés selon leur condition

#### Paramètres d'URL
- `condition`: string (NEW | USED | REFURBISHED)

#### Réponse de Succès (200)
```json
{
  "success": true,
  "data": [...]
}
```

### 6. Mettre à Jour le Stock d'un Produit
- **Méthode**: `PUT`
- **URL**: `/products/:id/stock`
- **Authentification**: Requise (propriétaire du produit)
- **Description**: Met à jour la quantité en stock d'un produit

#### Paramètres d'URL
- `id`: string (UUID du produit)

#### Corps de la Requête (JSON)
```json
{
  "stock": "number (1-9999)"
}
```

#### Réponse de Succès (200)
```json
{
  "success": true,
  "data": {
    "id": "string",
    "stock": "number",
    "updatedAt": "DateTime"
  }
}
```

## Notes
- Les produits sont créés avec un statut `PENDING` par défaut.
- Seuls les produits avec statut `VALIDATED` sont retournés dans la liste générale.
- Les produits VIP sont prioritaires dans la liste.
- Les photos sont stockées sur Cloudinary avec un `publicId` pour la gestion.
- Tous les champs sont maintenant obligatoires sauf `warrantyMonths` et `isVIP`.
- La relation avec les catégories permet de filtrer et organiser les produits.

## Test avec Postman

### Configuration Générale
- **URL de base**: `http://localhost:3000` (ou le port configuré dans `process.env.PORT`)
- **Headers par défaut**:
  - `Content-Type: application/json`

### 1. Inscription d'un Utilisateur (pour obtenir un token)
- **Méthode**: `POST`
- **URL**: `http://localhost:3000/auth/register`
- **Body** (raw JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "phone": "123456789",
  "password": "password123"
}
```

### 2. Connexion (pour obtenir les cookies de session)
- **Méthode**: `POST`
- **URL**: `http://localhost:3000/auth/login`
- **Body** (raw JSON):
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```
**Note**: Postman stockera automatiquement les cookies `accessToken` et `refreshToken` pour les requêtes suivantes.

### 3. Créer un Produit
- **Méthode**: `POST`
- **URL**: `http://localhost:3000/products`
- **Headers**:
  - `Content-Type: application/json`
- **Body** (raw JSON):
```json
{
  "title": "Mon Produit Test",
  "description": "Description de test pour le produit",
  "photos": [
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"
  ],
  "isVIP": false
}
```
**Note**: Utilisez des photos réelles prises avec votre appareil photo, converties en base64. Pour les tests, vous pouvez utiliser des outils en ligne pour convertir vos images JPG/PNG en base64.

### 4. Récupérer Tous les Produits
- **Méthode**: `GET`
- **URL**: `http://localhost:3000/products`
- **Headers**: Aucun header spécial requis

### 5. Récupérer un Produit par ID
- **Méthode**: `GET`
- **URL**: `http://localhost:3000/products/{productId}`
- **Headers**: Aucun header spécial requis
- **Note**: Remplacez `{productId}` par l'ID réel d'un produit existant

### 6. Vérifier la Santé du Serveur
- **Méthode**: `GET`
- **URL**: `http://localhost:3000/health`
- **Headers**: Aucun header spécial requis

### Conseils pour les Tests
- **Gestion des Cookies**: Postman gère automatiquement les cookies HTTP-only. Après la connexion, les requêtes suivantes incluront automatiquement les cookies. Le système rafraîchit automatiquement le token d'accès expiré en utilisant le refresh token.
- **Authentification Alternative**: Si vous préférez utiliser des headers au lieu des cookies, ajoutez `Authorization: Bearer {accessToken}` dans les headers des requêtes nécessitant une authentification.
- **Photos avec Appareil**: Prenez les photos avec votre appareil photo, puis convertissez-les en base64. Utilisez des outils en ligne gratuits comme "base64 image encoder" pour convertir vos fichiers JPG/PNG.
- **Format Base64**: Assurez-vous que vos chaînes base64 commencent par le bon préfixe (`data:image/jpeg;base64,` pour JPG ou `data:image/png;base64,` pour PNG).
- **Taille des Images**: Les images sont uploadées sur Cloudinary, donc la taille n'est pas limitée par le backend (limite JSON augmentée à 10MB).
- **Expiration des Tokens**: Les tokens d'accès expirent après 15 minutes, mais le système les rafraîchit automatiquement avec le refresh token (valide 7 jours).
- **Variables d'Environnement**: Configurez des variables dans Postman pour l'URL de base et les tokens si nécessaire.
- **Collection Postman**: Créez une collection avec toutes ces requêtes pour faciliter les tests répétés.