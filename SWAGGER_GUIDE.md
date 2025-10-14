# 📚 Guide Simple : Documentation API avec Swagger

## 🤔 C'est quoi Swagger ?

Imaginez que votre API est comme un restaurant. Swagger, c'est le **menu** qui explique :
- Quels plats (endpoints) sont disponibles
- Comment commander (requêtes)
- Ce que vous recevrez (réponses)

Au lieu d'un menu papier, c'est une **page web interactive** où vous pouvez tester les plats !

## 🚀 Installation (3 étapes simples)

### Étape 1 : Installer les packages
```bash
npm install swagger-jsdoc swagger-ui-express
```

### Étape 2 : Ajouter dans votre serveur
Dans `server.ts`, ajoutez ces lignes :

```typescript
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

// Configuration Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Fotol Jay',
      version: '1.0.0',
      description: 'API pour gérer les produits et utilisateurs',
    },
    servers: [{
      url: 'http://localhost:3000',
      description: 'Serveur de développement',
    }],
  },
  apis: ['./src/controllers/*.ts'], // Où chercher les descriptions
};

const swaggerSpecs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));
```

### Étape 3 : Démarrer le serveur
```bash
npm run dev
```

**🎉 Résultat** : Allez sur `http://localhost:3000/api-docs` et vous verrez votre documentation !

## 📝 Comment décrire un endpoint ?

Ajoutez des commentaires spéciaux au-dessus de vos fonctions contrôleur :

### Exemple simple : Créer un utilisateur

```typescript
/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Inscrire un nouvel utilisateur
 *     tags: [Authentification]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 description: Le nom de l'utilisateur
 *               email:
 *                 type: string
 *                 format: email
 *                 description: L'adresse email
 *               password:
 *                 type: string
 *                 description: Le mot de passe
 *     responses:
 *       201:
 *         description: Utilisateur créé avec succès
 *       400:
 *         description: Données invalides
 */
register = async (req: Request, res: Response) => {
  // Votre code ici
}
```

## 🔍 Explication de chaque partie

### 1. **Le chemin de l'endpoint**
```javascript
/auth/register:  // L'URL de votre endpoint
```

### 2. **La méthode HTTP**
```javascript
post:  // Peut être get, post, put, delete
```

### 3. **Le résumé**
```javascript
summary: Inscrire un nouvel utilisateur  // Description courte
```

### 4. **Le groupe (tag)**
```javascript
tags: [Authentification]  // Regroupe les endpoints similaires
```

### 5. **Les données envoyées (requestBody)**
```javascript
requestBody:
  required: true                    // Obligatoire ou non
  content:
    application/json:              // Type de contenu
      schema:
        type: object               // Type d'objet
        required: [name, email]    // Champs obligatoires
        properties:               // Description des champs
          name:
            type: string          // Type du champ
            description: Le nom   // Explication
```

### 6. **Les réponses possibles**
```javascript
responses:
  201:                            // Code HTTP
    description: Utilisateur créé // Explication
  400:
    description: Données invalides
```

## 🎮 Comment utiliser la documentation ?

### 1. **Ouvrir la page**
- Allez sur : `http://localhost:3000/api-docs`
- Vous verrez tous vos endpoints listés

### 2. **Tester un endpoint**
- Cliquez sur l'endpoint que vous voulez tester
- Cliquez sur le bouton **"Try it out"**
- Remplissez les champs du formulaire
- Cliquez sur **"Execute"**

### 3. **Voir le résultat**
- La réponse apparaît en bas
- Code HTTP (200, 400, etc.)
- Données JSON reçues

## 🔐 Authentification dans Swagger

Pour les endpoints qui nécessitent une connexion :

### 1. **Se connecter d'abord**
- Testez l'endpoint `/auth/login`
- Notez les cookies reçus

### 2. **Autoriser Swagger**
- Cliquez sur le bouton **"Authorize"** (en haut à droite)
- Dans "Value", mettez : `Bearer VOTRE_TOKEN_JWT`
- Ou configurez les cookies automatiquement

## 📊 Types de données courants

### Chaîne de caractères
```javascript
name:
  type: string
  description: Le nom
```

### Nombre
```javascript
age:
  type: number
  description: L'âge
```

### Booléen (vrai/faux)
```javascript
isVIP:
  type: boolean
  description: Est VIP ou non
```

### Liste
```javascript
photos:
  type: array
  items:
    type: string
  description: Liste d'URLs de photos
```

### Objet
```javascript
user:
  type: object
  properties:
    id:
      type: string
    name:
      type: string
```

## ✨ Avantages de Swagger

### Pour les développeurs :
- **Test rapide** : Pas besoin de Postman pour tester
- **Documentation auto** : Se met à jour avec le code
- **Économie de temps** : Plus besoin d'écrire une doc séparée

### Pour l'équipe :
- **Communication claire** : Tout le monde comprend l'API
- **Réduction d'erreurs** : Interface guidée pour les tests
- **Maintenance facile** : Un seul endroit pour tout

## 🎯 Exemple complet

Voici ce que vous verrez pour l'endpoint d'inscription :

```
📁 Authentification
  📄 POST /auth/register - Inscrire un nouvel utilisateur

  🔷 Corps de la requête :
    {
      "name": "John Doe",
      "email": "john@example.com",
      "password": "secret123"
    }

  ✅ Réponses :
    201 - Utilisateur créé avec succès
    400 - Données invalides
```

## 🚨 Points importants

1. **Mettez à jour** : Quand vous changez le code, la doc se met à jour automatiquement
2. **Testez tout** : Vérifiez que chaque endpoint fonctionne dans Swagger
3. **Soyez précis** : Donnez des descriptions claires pour chaque champ
4. **Utilisez des exemples** : Montrez des données réelles quand possible

## 🎉 Conclusion

Swagger transforme votre code en **documentation vivante** ! Au lieu d'écrire une documentation séparée qui devient vite obsolète, votre code **génère automatiquement** une belle interface pour tester et comprendre votre API.

**C'est comme avoir un menu interactif pour votre restaurant API ! 🍽️**

---

*Astuce : Commencez par documenter 1-2 endpoints, puis étendez à toute votre API.*