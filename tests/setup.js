import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

beforeAll(async () => {
  // Nettoyer la base de données de test avant tous les tests
  // Supprimer d'abord les enregistrements dépendants (photos, produits, notifications, categories)
  // puis supprimer les utilisateurs pour éviter les violations de contraintes FK (ownerId)
  await prisma.photo.deleteMany();
  await prisma.product.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});