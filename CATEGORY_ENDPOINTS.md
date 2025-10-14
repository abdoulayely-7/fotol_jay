# Endpoints Catégories

## Vue d'ensemble
Les endpoints catégories permettent de gérer les catégories de produits dans l'application. Seuls les administrateurs peuvent créer, modifier ou supprimer des catégories. Les utilisateurs peuvent uniquement les consulter pour choisir une catégorie lors de la création d'un produit.

## Endpoints Disponibles

### 1. Récupérer Toutes les Catégories
- **Méthode**: `GET`
- **URL**: `/categories`
- **Authentification**: Non requise
- **Description**: Récupère la liste de toutes les catégories disponibles

#### Réponse de Succès (200)
```json
{
  "status": "success",
  "data": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "createdAt": "DateTime",
      "updatedAt": "DateTime"
    }
  ]
}
```

### 2. Récupérer une Catégorie par ID
- **Méthode**: `GET`
- **URL**: `/categories/:id`
- **Authentification**: Non requise
- **Description**: Récupère les détails d'une catégorie spécifique

#### Paramètres d'URL
- `id`: string (UUID de la catégorie)

#### Réponse de Succès (200)
```json
{
  "status": "success",
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
}
```

### 3. Créer une Catégorie (Admin uniquement)
- **Méthode**: `POST`
- **URL**: `/categories`
- **Authentification**: Requise (Admin)
- **Description**: Crée une nouvelle catégorie

#### Corps de la Requête (JSON)
```json
{
  "name": "string (2-50 caractères)",
  "description": "string (optionnel, max 200 caractères)"
}
```

#### Réponse de Succès (201)
```json
{
  "status": "success",
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
}
```

### 4. Modifier une Catégorie (Admin uniquement)
- **Méthode**: `PUT`
- **URL**: `/categories/:id`
- **Authentification**: Requise (Admin)
- **Description**: Modifie une catégorie existante

#### Paramètres d'URL
- `id`: string (UUID de la catégorie)

#### Corps de la Requête (JSON)
```json
{
  "name": "string (optionnel, 2-50 caractères)",
  "description": "string (optionnel, max 200 caractères)"
}
```

#### Réponse de Succès (200)
```json
{
  "status": "success",
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
}
```

### 5. Supprimer une Catégorie (Admin uniquement)
- **Méthode**: `DELETE`
- **URL**: `/categories/:id`
- **Authentification**: Requise (Admin)
- **Description**: Supprime une catégorie

#### Paramètres d'URL
- `id`: string (UUID de la catégorie)

#### Réponse de Succès (200)
```json
{
  "status": "success",
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
}
```

## Modèles de Données

### Category
```typescript
{
  id: string;
  name: string; // 2-50 caractères, unique
  description?: string; // Optionnel, max 200 caractères
  createdAt: DateTime;
  updatedAt: DateTime;
}
```

## Contraintes et Règles

### Rôles et Permissions
- **Lecture** : Accessible à tous les utilisateurs (nécessaire pour créer des produits)
- **Écriture** : Réservé aux administrateurs uniquement
- Vérification des rôles via JWT token

### Validation des Données
- **Nom** : Obligatoire, 2-50 caractères, doit être unique
- **Description** : Optionnelle, maximum 200 caractères
- **ID** : Doit être un UUID valide

### Règles Métier
- Les catégories sont triées par nom (ordre alphabétique)
- Une catégorie peut contenir plusieurs produits
- La suppression d'une catégorie n'est possible que si elle ne contient pas de produits

## Test avec Postman

### Configuration Générale
- **URL de base**: `http://localhost:3000`
- **Headers par défaut**:
  - `Content-Type: application/json`

### 1. Récupérer Toutes les Catégories
- **Méthode**: `GET`
- **URL**: `http://localhost:3000/categories`

### 2. Créer une Catégorie (Admin)
- **Méthode**: `POST`
- **URL**: `http://localhost:3000/categories`
- **Headers**:
  - `Content-Type: application/json`
  - `Authorization: Bearer {admin_token}`
- **Body**:
```json
{
  "name": "Électronique",
  "description": "Produits électroniques et gadgets"
}
```

### 3. Modifier une Catégorie (Admin)
- **Méthode**: `PUT`
- **URL**: `http://localhost:3000/categories/{category_id}`
- **Headers**:
  - `Content-Type: application/json`
  - `Authorization: Bearer {admin_token}`
- **Body**:
```json
{
  "name": "Électronique & Gadgets",
  "description": "Tous vos produits électroniques préférés"
}
```

## Notes Importantes
- Les catégories sont essentielles pour organiser les produits
- Seuls les administrateurs peuvent gérer les catégories
- Les utilisateurs ont besoin des catégories pour créer des produits
- Le nom des catégories doit être unique dans le système