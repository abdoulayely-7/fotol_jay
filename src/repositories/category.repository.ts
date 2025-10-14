import type { ICategoryRepository } from "./ICategoryRepository.js";
import prisma from "../prisma/client.js";

export class CategoryRepository implements ICategoryRepository {
    async createCategory(data: { name: string; description?: string }) {
        return prisma.category.create({
            data,
        });
    }

    async getCategories() {
        return prisma.category.findMany({
            orderBy: { name: "asc" },
        });
    }

    async getCategoryById(id: string) {
        return prisma.category.findUnique({
            where: { id: id.toString() },
        });
    }

    async updateCategory(id: string, data: { name?: string; description?: string }) {
        return prisma.category.update({
            where: { id: id.toString() },
            data,
        });
    }

    async deleteCategory(id: string) {
        return prisma.category.delete({
            where: { id: id.toString() },
        });
    }
}