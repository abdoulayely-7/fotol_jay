import { z } from "zod";

export const approveProductSchema = z.object({
    id: z.string().uuid("ID du produit invalide"),
});

export const rejectProductSchema = z.object({
    id: z.string().uuid("ID du produit invalide"),
    reason: z.string().optional(),
});

export type ApproveProductInput = z.infer<typeof approveProductSchema>;
export type RejectProductInput = z.infer<typeof rejectProductSchema>;