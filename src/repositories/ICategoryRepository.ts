import type { Category } from "@prisma/client";

export interface ICategoryRepository {
    createCategory(data: { name: string; description?: string | undefined }): Promise<Category>;
    getCategories(): Promise<Category[]>;
    getCategoryById(id: string): Promise<Category | null>;
    updateCategory(id: string, data: { name?: string | undefined; description?: string | undefined }): Promise<Category>;
    deleteCategory(id: string): Promise<Category>;
}