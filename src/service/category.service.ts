import type { ICategoryService } from "./ICategoryService.js";
import type { ICategoryRepository } from "../repositories/ICategoryRepository.js";

export class CategoryService implements ICategoryService {
    constructor(private repo: ICategoryRepository) {}

    async createCategory(data: { name: string; description?: string }) {
        return this.repo.createCategory(data);
    }

    async getCategories() {
        return this.repo.getCategories();
    }

    async getCategoryById(id: string) {
        return this.repo.getCategoryById(id);
    }

    async updateCategory(id: string, data: { name?: string; description?: string }) {
        return this.repo.updateCategory(id, data);
    }

    async deleteCategory(id: string) {
        return this.repo.deleteCategory(id);
    }
}