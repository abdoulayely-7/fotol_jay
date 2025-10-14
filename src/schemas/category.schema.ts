import { z } from "zod";

export const createCategorySchema = z.object({
    name: z.string().min(2, "Le nom doit contenir au moins 2 caractères").max(50, "Le nom ne peut pas dépasser 50 caractères"),
    description: z.string().max(200, "La description ne peut pas dépasser 200 caractères").optional(),
});

export const updateCategorySchema = z.object({
    name: z.string().min(2, "Le nom doit contenir au moins 2 caractères").max(50, "Le nom ne peut pas dépasser 50 caractères").optional(),
    description: z.string().max(200, "La description ne peut pas dépasser 200 caractères").optional(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;