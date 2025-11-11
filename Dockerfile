# Utiliser une image Node.js officielle comme image de base
FROM node:18-alpine AS base

# Définir le répertoire de travail dans le conteneur
WORKDIR /app

# Copier les fichiers de configuration des dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm ci --only=production

# Étape de build pour TypeScript
FROM base AS builder

# Installer les dépendances de développement
RUN npm ci

# Copier le code source
COPY . .

# Compiler TypeScript
RUN npm run build

# Étape finale pour l'image de production
FROM node:18-alpine AS production

# Créer un utilisateur non-root pour la sécurité
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Définir le répertoire de travail
WORKDIR /app

# Copier les dépendances de production depuis l'étape base
COPY --from=base --chown=nextjs:nodejs /app/package*.json ./
COPY --from=base --chown=nextjs:nodejs /app/node_modules ./node_modules

# Copier le code compilé depuis l'étape builder
COPY --from=builder --chown=nextjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nextjs:nodejs /app/src ./src
COPY --from=builder --chown=nextjs:nodejs /app/prisma ./prisma

# Générer le client Prisma
RUN npx prisma generate

# Changer pour l'utilisateur non-root
USER nextjs

# Exposer le port sur lequel l'application fonctionne
EXPOSE 3000

# Variables d'environnement
ENV NODE_ENV=production
ENV PORT=3000

# Commande pour démarrer l'application
CMD ["npm", "start"]