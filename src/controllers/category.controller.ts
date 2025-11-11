import type { Request, Response } from "express";
import type { ICategoryService } from "../service/ICategoryService.js";
import { ResponseHandler } from "../utils/ResponseHandler.js";

/**
 * @swagger
 * tags:
 *   - name: Catégories
 *     description: Gestion des catégories de produits
 */

export class CategoryController {
    constructor(private categoryService: ICategoryService) {}

    /**
     * @swagger
     * /categories:
     *   post:
     *     summary: Créer une nouvelle catégorie
     *     tags: [Catégories]
     *     security:
     *       - bearerAuth: []
     *       - cookieAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *             properties:
     *               name:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 50
     *                 description: Nom de la catégorie (2-50 caractères, unique)
     *                 example: "Électronique"
     *               description:
     *                 type: string
     *                 maxLength: 200
     *                 description: Description optionnelle de la catégorie
     *                 example: "Produits électroniques et gadgets"
     *     responses:
     *       201:
     *         description: Catégorie créée avec succès
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: string
     *                       description: ID unique de la catégorie
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "Électronique"
     *                     description:
     *                       type: string
     *                       nullable: true
     *                       example: "Produits électroniques et gadgets"
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                     updatedAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *       400:
     *         description: Données invalides
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "name"
     *                       message:
     *                         type: string
     *                         example: "Le nom doit contenir au moins 2 caractères"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     *       403:
     *         description: Accès non autorisé - Admin requis
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "auth"
     *                       message:
     *                         type: string
     *                         example: "Accès non autorisé"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     */
    /**
     * @swagger
     * /categories:
     *   post:
     *     summary: Créer une nouvelle catégorie
     *     tags: [Catégories]
     *     security:
     *       - bearerAuth: []
     *       - cookieAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *             properties:
     *               name:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 50
     *                 description: Nom de la catégorie (2-50 caractères, unique)
     *                 example: "Électronique"
     *               description:
     *                 type: string
     *                 maxLength: 200
     *                 description: Description optionnelle de la catégorie
     *                 example: "Produits électroniques et gadgets"
     *     responses:
     *       201:
     *         description: Catégorie créée avec succès
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: string
     *                       description: ID unique de la catégorie
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "Électronique"
     *                     description:
     *                       type: string
     *                       nullable: true
     *                       example: "Produits électroniques et gadgets"
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                     updatedAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                 errors:
     *                   type: array
     *                   example: []
     *       400:
     *         description: Données invalides
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "name"
     *                       message:
     *                         type: string
     *                         example: "Le nom doit contenir au moins 2 caractères"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     *       403:
     *         description: Accès non autorisé - Admin requis
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "auth"
     *                       message:
     *                         type: string
     *                         example: "Accès non autorisé"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     *       409:
     *         description: Conflit - Catégorie avec ce nom existe déjà
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "name"
     *                       message:
     *                         type: string
     *                         example: "Une catégorie avec ce nom existe déjà"
     *                       code:
     *                         type: string
     *                         example: "duplicate_name"
     */
    createCategory = async (req: Request, res: Response): Promise<void> => {
        try {
            // Vérifier que l'utilisateur est admin
            const userRole = req.user?.role;
            if (userRole !== 'ADMIN') {
                ResponseHandler.error(res, [{ field: "auth", message: "Accès non autorisé - Admin requis", code: "unauthorized" }], 403);
                return;
            }

            // Validation des données
            const validatedData = await import("../schemas/category.schema.js").then(m => m.createCategorySchema.parse(req.body));

            const category = await this.categoryService.createCategory(validatedData);
            ResponseHandler.success(res, category, 201);
        } catch (err: any) {
            // Gestion spécifique des erreurs Prisma
            if (err.code === 'P2002' && err.meta?.target?.includes('name')) {
                ResponseHandler.error(res, [{ field: "name", message: "Une catégorie avec ce nom existe déjà", code: "duplicate_name" }], 409);
                return;
            }
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /categories:
     *   get:
     *     summary: Récupérer toutes les catégories
     *     tags: [Catégories]
     *     responses:
     *       200:
     *         description: Liste des catégories récupérée avec succès
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       id:
     *                         type: string
     *                         description: ID unique de la catégorie
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       name:
     *                         type: string
     *                         example: "Électronique"
     *                       description:
     *                         type: string
     *                         nullable: true
     *                         example: "Produits électroniques et gadgets"
     *                       createdAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       updatedAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     */
    /**
     * @swagger
     * /categories:
     *   get:
     *     summary: Récupérer toutes les catégories
     *     tags: [Catégories]
     *     responses:
     *       200:
     *         description: Liste des catégories récupérée avec succès
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       id:
     *                         type: string
     *                         description: ID unique de la catégorie
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       name:
     *                         type: string
     *                         example: "Électronique"
     *                       description:
     *                         type: string
     *                         nullable: true
     *                         example: "Produits électroniques et gadgets"
     *                       createdAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       updatedAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     */
    getCategories = async (_req: Request, res: Response): Promise<void> => {
        try {
            const categories = await this.categoryService.getCategories();
            ResponseHandler.success(res, categories);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /categories/{id}:
     *   get:
     *     summary: Récupérer une catégorie par son ID
     *     tags: [Catégories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *         description: ID unique de la catégorie
     *         example: "550e8400-e29b-41d4-a716-446655440000"
     *     responses:
     *       200:
     *         description: Catégorie trouvée et retournée avec succès
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "Électronique"
     *                     description:
     *                       type: string
     *                       nullable: true
     *                       example: "Produits électroniques et gadgets"
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                     updatedAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *       400:
     *         description: ID invalide
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "id"
     *                       message:
     *                         type: string
     *                         example: "ID invalide"
     *                       code:
     *                         type: string
     *                         example: "invalid_id"
     *       404:
     *         description: Catégorie non trouvée
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "category"
     *                       message:
     *                         type: string
     *                         example: "Catégorie non trouvée"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    getCategoryById = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.params.id;
            if (!id) {
                ResponseHandler.error(res, [{ field: "id", message: "ID invalide", code: "invalid_id" }], 400);
                return;
            }

            const category = await this.categoryService.getCategoryById(id);
            if (!category) {
                ResponseHandler.error(res, [{ field: "category", message: "Catégorie non trouvée", code: "not_found" }], 404);
                return;
            }

            ResponseHandler.success(res, category);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /categories/{id}:
     *   put:
     *     summary: Mettre à jour une catégorie
     *     tags: [Catégories]
     *     security:
     *       - bearerAuth: []
     *       - cookieAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *         description: ID unique de la catégorie
     *         example: "550e8400-e29b-41d4-a716-446655440000"
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 50
     *                 description: Nouveau nom de la catégorie (optionnel)
     *                 example: "Électronique & Gadgets"
     *               description:
     *                 type: string
     *                 maxLength: 200
     *                 description: Nouvelle description (optionnel)
     *                 example: "Tous vos produits électroniques préférés"
     *     responses:
     *       200:
     *         description: Catégorie mise à jour avec succès
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "Électronique & Gadgets"
     *                     description:
     *                       type: string
     *                       nullable: true
     *                       example: "Tous vos produits électroniques préférés"
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                     updatedAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:30:00.000Z"
     *       400:
     *         description: Données invalides
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "name"
     *                       message:
     *                         type: string
     *                         example: "Le nom doit contenir au moins 2 caractères"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     *       403:
     *         description: Accès non autorisé - Admin requis
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "auth"
     *                       message:
     *                         type: string
     *                         example: "Accès non autorisé"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     *       404:
     *         description: Catégorie non trouvée
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "category"
     *                       message:
     *                         type: string
     *                         example: "Catégorie non trouvée"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    updateCategory = async (req: Request, res: Response): Promise<void> => {
        try {
            // Vérifier que l'utilisateur est admin
            const userRole = req.user?.role;
            if (userRole !== 'ADMIN') {
                ResponseHandler.error(res, [{ field: "auth", message: "Accès non autorisé - Admin requis", code: "unauthorized" }], 403);
                return;
            }

            const id = req.params.id;
            if (!id) {
                ResponseHandler.error(res, [{ field: "id", message: "ID invalide", code: "invalid_id" }], 400);
                return;
            }

            // Validation des données
            const validatedData = await import("../schemas/category.schema.js").then(m => m.updateCategorySchema.parse(req.body));

            const category = await this.categoryService.updateCategory(id, validatedData);
            ResponseHandler.success(res, category);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /categories/{id}:
     *   delete:
     *     summary: Supprimer une catégorie
     *     tags: [Catégories]
     *     security:
     *       - bearerAuth: []
     *       - cookieAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *         description: ID unique de la catégorie à supprimer
     *         example: "550e8400-e29b-41d4-a716-446655440000"
     *     responses:
     *       200:
     *         description: Catégorie supprimée avec succès
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "Électronique"
     *                     description:
     *                       type: string
     *                       nullable: true
     *                       example: "Produits électroniques et gadgets"
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                     updatedAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *       403:
     *         description: Accès non autorisé - Admin requis
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "auth"
     *                       message:
     *                         type: string
     *                         example: "Accès non autorisé"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     *       404:
     *         description: Catégorie non trouvée
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 data:
     *                   type: null
     *                 errors:
     *                   type: array
     *                   items:
     *                     type: object
     *                     properties:
     *                       field:
     *                         type: string
     *                         nullable: true
     *                         example: "category"
     *                       message:
     *                         type: string
     *                         example: "Catégorie non trouvée"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    deleteCategory = async (req: Request, res: Response): Promise<void> => {
        try {
            // Vérifier que l'utilisateur est admin
            const userRole = req.user?.role;
            if (userRole !== 'ADMIN') {
                ResponseHandler.error(res, [{ field: "auth", message: "Accès non autorisé - Admin requis", code: "unauthorized" }], 403);
                return;
            }

            const id = req.params.id;
            if (!id) {
                ResponseHandler.error(res, [{ field: "id", message: "ID invalide", code: "invalid_id" }], 400);
                return;
            }

            const category = await this.categoryService.deleteCategory(id);
            ResponseHandler.success(res, category);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };
}