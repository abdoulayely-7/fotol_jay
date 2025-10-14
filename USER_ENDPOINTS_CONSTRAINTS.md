# Contraintes des Endpoints Utilisateurs

## Vue d'ensemble
Les endpoints utilisateurs gèrent l'authentification et la gestion des comptes utilisateur avec des contraintes strictes de sécurité et de validation.

## Contraintes Techniques

### 1. **Sécurité et Authentification**
- **JWT Tokens** : Utilisation de tokens JWT avec expiration
  - Access Token : 15 minutes
  - Refresh Token : 7 jours
- **Cookies HTTP-only** : Stockage sécurisé des tokens
- **Hashage des mots de passe** : bcrypt avec salt
- **Validation des rôles** : USER, ADMIN, MODERATOR uniquement

### 2. **Contraintes de Validation**

#### Inscription (`POST /auth/register`)
```typescript
// Contraintes obligatoires
name: string (2-100 caractères)
email: string (format email valide, unique)
phone: string (9-15 caractères, unique, format international)
password: string (6-128 caractères)

// Contraintes optionnelles
role: 'USER' | 'ADMIN' | 'MODERATOR' (défaut: 'USER')
```

**Règles métier :**
- Email doit être unique dans la base de données
- Téléphone doit être unique dans la base de données
- Mot de passe minimum 6 caractères
- Nom entre 2 et 100 caractères
- Téléphone accepte format international (+221..., 77..., etc.)

#### Connexion (`POST /auth/login`)
```typescript
// Contraintes obligatoires
email: string (format email valide)
password: string (minimum 1 caractère)
```

**Règles métier :**
- Vérification des identifiants
- Génération de tokens JWT
- Stockage en cookies HTTP-only

### 3. **Contraintes de Données**

#### Format des données d'entrée
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+221771234567",
  "password": "SecurePass123!",
  "role": "USER"
}
```

#### Format des données de sortie
```json
{
  "status": "success",
  "data": {
    "id": "uuid-v4",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "phone": "+221771234567",
    "role": "USER",
    "isVIP": false,
    "createdAt": "2025-10-13T12:00:00.000Z"
  }
}
```

### 4. **Contraintes d'Erreurs**

#### Types d'erreurs gérées
- **Validation Zod** : Format des données invalide
- **Conflits de données** : Email/téléphone déjà existant
- **Authentification** : Identifiants incorrects
- **Autorisation** : Token manquant/invalide
- **Ressources** : Utilisateur non trouvé

#### Format des erreurs
```json
{
  "status": "error",
  "data": null,
  "errors": [
    {
      "field": "email", // ou null pour erreurs générales
      "message": "Un utilisateur avec cet email existe déjà",
      "code": "validation_error"
    }
  ]
}
```

### 5. **Contraintes de Performance**

#### Limites et quotas
- **Rate limiting** : À implémenter côté infrastructure
- **Timeout** : 30 secondes maximum par requête
- **Taille payload** : 10MB maximum (pour les futures uploads)

#### Optimisations
- **Index base de données** : email, phone, id
- **Cache** : À implémenter pour les sessions fréquentes
- **Logs** : Audit des connexions/déconnexions

### 6. **Contraintes de Conformité**

#### RGPD/Confidentialité
- **Hashage irréversible** des mots de passe
- **Pas de stockage** du mot de passe en clair
- **Cookies sécurisés** (HttpOnly, Secure, SameSite)
- **Expiration automatique** des sessions

#### Sécurité
- **Protection XSS** : Sanitisation des entrées
- **Protection CSRF** : Via SameSite cookies
- **Audit logging** : Toutes les actions sensibles
- **Rate limiting** : Protection contre les attaques par force brute

### 7. **Contraintes Métier**

#### Rôles utilisateur
- **USER** : Utilisateur standard, peut créer des produits
- **ADMIN** : Accès administration, gestion utilisateurs
- **MODERATOR** : Modération des contenus

#### Statut VIP
- **isVIP** : boolean indiquant le statut premium
- **vipExpiry** : date d'expiration du statut VIP (optionnel)

### 8. **Contraintes d'Intégration**

#### APIs externes
- **Cloudinary** : Upload et gestion des médias
- **Base de données** : MySQL avec Prisma ORM
- **Email service** : À implémenter pour récupération mot de passe

#### Webhooks/Callbacks
- **Notifications** : À implémenter pour événements importants
- **Audit trails** : Logging des actions sensibles

### 9. **Contraintes de Maintenance**

#### Monitoring
- **Health checks** : `/health` endpoint
- **Metrics** : Temps de réponse, taux d'erreur
- **Logs** : Niveau debug/production

#### Mises à jour
- **Migration DB** : Scripts versionnés
- **API versioning** : Préparation pour v2
- **Backward compatibility** : Maintenir compatibilité

### 10. **Contraintes Futures**

#### Évolutivité
- **Microservices** : Préparation séparation auth/users
- **OAuth** : Support Google/Facebook login
- **2FA** : Authentification à deux facteurs
- **API Keys** : Pour intégrations tierces

#### Performance
- **Redis cache** : Sessions et données fréquentes
- **CDN** : Distribution des assets statiques
- **Load balancing** : Support multi-instances

---

## Résumé des Contraintes Critiques

| Aspect | Contrainte | Justification |
|--------|------------|---------------|
| **Email** | Unique, format valide | Sécurité et unicité |
| **Téléphone** | Unique, format international | Vérification identité |
| **Mot de passe** | 6+ caractères, hashé | Sécurité des comptes |
| **Tokens** | JWT 15min/7j, HTTP-only | Sécurité sessions |
| **Rôles** | Enum strict | Contrôle d'accès |
| **Erreurs** | Format structuré | Debugging et UX |

Ces contraintes assurent un système d'authentification robuste, sécurisé et maintenable. 🎯