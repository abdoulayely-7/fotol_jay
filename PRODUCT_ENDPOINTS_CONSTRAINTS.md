# Contraintes des Endpoints Produits

## Vue d'ensemble
Les endpoints produits gèrent la création, consultation et gestion des produits avec photos uploadées sur Cloudinary.

## Contraintes Techniques

### 1. **Upload et Stockage des Médias**
- **Cloudinary** : Service de stockage d'images
  - Format supporté : JPEG, PNG, WebP
  - Taille maximale : 10MB par image
  - Compression automatique
  - CDN global pour distribution rapide

### 2. **Contraintes de Données**

#### Création de produit (`POST /products`)
```typescript
// Contraintes obligatoires
title: string (3-200 caractères)
description: string (5-1000 caractères)
photos: string[] (1-3 photos en base64)

// Contraintes optionnelles
isVIP: boolean (défaut: false)
```

**Règles métier :**
- Photos doivent être en base64 avec préfixe `data:image/...;base64,`
- Upload automatique sur Cloudinary
- Stockage du `publicId` pour gestion future
- Produit créé avec statut `PENDING` par défaut

#### Consultation des produits (`GET /products`)
```typescript
// Paramètres optionnels
page: number (défaut: 1, min: 1)
limit: number (défaut: 20, min: 1, max: 100)
search: string (2-100 caractères, optionnel)
vip_only: boolean (défaut: false)
```

**Règles métier :**
- Seuls les produits `VALIDATED` sont retournés
- Produits VIP en priorité dans les résultats
- Pagination obligatoire pour performance
- Recherche full-text sur titre et description

### 3. **Contraintes de Sécurité**

#### Authentification
- **Création** : Authentification JWT requise
- **Consultation** : Publique (pas d'authentification)
- **Propriété** : Seul le propriétaire peut modifier son produit

#### Autorisation
- Utilisateur connecté peut créer des produits
- Administrateur peut valider/rejeter des produits
- Modérateur peut gérer les signalements

### 4. **Contraintes de Performance**

#### Base de données
- **Index** : `status`, `isVip`, `ownerId`, `createdAt`
- **Relations optimisées** : Include sélectif des données utilisateur
- **Pagination** : Curseur-based pour gros volumes

#### Cache et CDN
- **Images** : Cloudinary CDN global
- **Données** : Cache Redis (à implémenter)
- **Compression** : Gzip automatique

### 5. **Contraintes Métier**

#### Statuts de produit
- **PENDING** : En attente de validation
- **VALIDATED** : Approuvé et visible
- **REJECTED** : Refusé (motif requis)
- **DELETED** : Supprimé (soft delete)

#### Gestion des photos
- **1-3 photos** par produit
- **Formats acceptés** : JPG, PNG
- **Taille optimisée** : Redimensionnement automatique
- **PublicId** : Identifiant unique Cloudinary

#### VIP et Priorisation
- **Produits VIP** : Affichés en premier
- **Expiration** : Statut VIP temporaire
- **Tarification** : Coût additionnel pour VIP

### 6. **Contraintes d'Intégration**

#### APIs externes
- **Cloudinary** : Upload, transformation, livraison
- **Base de données** : MySQL avec Prisma ORM
- **Cache** : Redis (futur)
- **Monitoring** : Logs structurés

#### Webhooks/Callbacks
- **Validation produit** : Notification au propriétaire
- **Signalement** : Alerte modérateur
- **Statistiques** : Métriques d'usage

### 7. **Contraintes de Validation**

#### Format des données d'entrée
```json
{
  "title": "iPhone 15 Pro Max",
  "description": "Excellent état, tous accessoires",
  "photos": [
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
    "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
  ],
  "isVIP": false
}
```

#### Format des données de sortie
```json
{
  "status": "success",
  "data": {
    "id": "uuid-v4",
    "title": "iPhone 15 Pro Max",
    "description": "Excellent état...",
    "status": "PENDING",
    "photos": [
      {
        "id": "uuid",
        "url": "https://res.cloudinary.com/...",
        "publicId": "folder/filename"
      }
    ],
    "owner": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com"
      // Mot de passe EXCLU pour sécurité
    }
  }
}
```

### 8. **Contraintes d'Erreurs**

#### Types d'erreurs gérées
- **Validation Zod** : Format des données invalide
- **Upload Cloudinary** : Échec upload image
- **Quota dépassé** : Limite photos atteinte
- **Droits insuffisants** : Action non autorisée
- **Ressource introuvable** : Produit inexistant

#### Codes d'erreur spécifiques
```typescript
// Produits
"title_too_short": "Titre trop court"
"description_too_short": "Description insuffisante"
"min_photos_required": "Au moins une photo requise"
"max_photos_exceeded": "Maximum 3 photos"
"invalid_image_format": "Format d'image non supporté"
"upload_failed": "Échec de l'upload"
```

### 9. **Contraintes de Monitoring**

#### Métriques à suivre
- **Taux de succès** : Uploads réussis/échoués
- **Performance** : Temps de réponse par endpoint
- **Usage** : Nombre de produits créés/consultés
- **Stockage** : Utilisation Cloudinary

#### Alertes
- **Quota Cloudinary** : Approche limite
- **Taux d'erreur** : > 5% sur 5 minutes
- **Performance** : > 2s de réponse moyenne

### 10. **Contraintes Futures**

#### Évolutivité
- **Catégories** : Classification des produits
- **Recherche avancée** : Filtres multiples
- **Modération IA** : Détection automatique contenu inapproprié
- **Analytics** : Statistiques détaillées

#### Performance
- **Index Elasticsearch** : Recherche full-text
- **Cache multi-niveau** : Redis + CDN
- **Compression** : WebP, AVIF
- **Lazy loading** : Images à la demande

---

## Résumé des Contraintes Critiques

| Aspect | Contrainte | Justification |
|--------|------------|---------------|
| **Photos** | 1-3 images, base64, Cloudinary | Qualité et performance |
| **Titre** | 3-200 caractères | Lisibilité et SEO |
| **Description** | 5-1000 caractères | Information complète |
| **Authentification** | JWT requis pour création | Sécurité |
| **Statut** | PENDING → VALIDATED | Modération |
| **VIP** | Priorité d'affichage | Monétisation |
| **Pagination** | Obligatoire | Performance |

Ces contraintes assurent un système de produits robuste, sécurisé et évolutif. 📦