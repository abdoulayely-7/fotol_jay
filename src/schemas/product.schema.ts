import { z } from "zod";

export const createProductSchema = z.object({
    title: z.string().min(3, "Le titre doit contenir au moins 3 caractères").max(100, "Le titre ne peut pas dépasser 100 caractères"),
    description: z.string().min(5, "La description est trop courte").max(1000, "La description ne peut pas dépasser 1000 caractères"),
    price: z.number().positive("Le prix doit être positif").max(999999.99, "Le prix ne peut pas dépasser 999999.99"),
    condition: z.enum(["NEW", "USED", "REFURBISHED"]).default("NEW"),

    warrantyMonths: z.number().int().min(0, "La garantie ne peut pas être négative").max(120, "La garantie ne peut pas dépasser 120 mois").optional(),
    stock: z.number().int().min(1, "Le stock doit être d'au moins 1").max(9999, "Le stock ne peut pas dépasser 9999").optional().default(1),
    location: z.string().min(2, "La localisation doit contenir au moins 2 caractères").max(100, "La localisation ne peut pas dépasser 100 caractères"),
    categoryId: z.string().uuid("L'ID de catégorie doit être un UUID valide"),
    photos: z
        .array(z.string())
        .min(1, "Au moins une photo est obligatoire")
        .max(3, "Vous ne pouvez envoyer que 3 photos maximum"),
    isVIP: z.boolean().optional(),
});

export const updateStockSchema = z.object({
    stock: z.number().int().min(1, "Le stock doit être d'au moins 1").max(9999, "Le stock ne peut pas dépasser 9999"),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateStockInput = z.infer<typeof updateStockSchema>;
