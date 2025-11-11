import type { Request, Response } from "express";
import type { IProductService } from "../service/IProductService.js";
import { ResponseHandler } from "../shared/index.js";

/**
 * @swagger
 * tags:
 *   - name: Produits
 *     description: Gestion des produits et annonces
 *   - name: Modération
 *     description: Fonctions de modération pour les administrateurs
 */

export class ProductController {
    constructor(private productService: IProductService) { }

    /**
     * @swagger
     * /products:
     *   post:
     *     summary: Créer un nouveau produit
     *     tags: [Produits]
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
     *               - title
     *               - description
     *               - price
     *               - condition
     *               - location
     *               - categoryId
     *               - photos
     *             properties:
     *               title:
     *                 type: string
     *                 minLength: 3
     *                 maxLength: 100
     *                 description: Titre du produit
     *                 example: "iPhone 15 Pro Max"
     *               description:
     *                 type: string
     *                 minLength: 5
     *                 maxLength: 1000
     *                 description: Description détaillée du produit
     *                 example: "iPhone 15 Pro Max 256GB en excellent état"
     *               price:
     *                 type: number
     *                 minimum: 0
     *                 maximum: 999999.99
     *                 description: Prix du produit
     *                 example: 1500000
     *               condition:
     *                 type: string
     *                 enum: [NEW, USED, REFURBISHED]
     *                 description: État du produit
     *                 example: "NEW"
     *               warrantyMonths:
     *                 type: integer
     *                 minimum: 0
     *                 maximum: 120
     *                 description: Durée de garantie en mois (optionnel)
     *                 example: 12
     *               stock:
     *                 type: integer
     *                 minimum: 1
     *                 maximum: 9999
     *                 description: Quantité en stock (défaut 1)
     *                 example: 5
     *               location:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 100
     *                 description: Localisation du produit
     *                 example: "Dakar, Plateau"
     *               categoryId:
     *                 type: string
     *                 format: uuid
     *                 description: ID de la catégorie
     *                 example: "550e8400-e29b-41d4-a716-446655440003"
     *               photos:
     *                 type: array
     *                 minItems: 1
     *                 maxItems: 3
     *                 items:
     *                   type: string
     *                 description: Liste des photos en base64 (1 à 3 photos)
     *                 example: ["data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"]
     *               isVIP:
     *                 type: boolean
     *                 description: Produit VIP (optionnel)
     *                 example: false
     *     responses:
     *       201:
     *         description: Produit créé avec succès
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
     *                     title:
     *                       type: string
     *                       example: "iPhone 15 Pro Max"
     *                     description:
     *                       type: string
     *                       example: "iPhone 15 Pro Max 256GB en excellent état"
     *                     price:
     *                       type: number
     *                       example: 1500000
     *                     condition:
     *                       type: string
     *                       enum: [NEW, USED, REFURBISHED]
     *                       example: "NEW"
     *                     warrantyMonths:
     *                       type: integer
     *                       nullable: true
     *                       example: 12
     *                     stock:
     *                       type: integer
     *                       example: 5
     *                     location:
     *                       type: string
     *                       example: "Dakar, Plateau"
     *                     categoryId:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440003"
     *                     status:
     *                       type: string
     *                       enum: [PENDING, VALIDATED, REJECTED, DELETED]
     *                       example: "PENDING"
     *                     publishedAt:
     *                       type: string
     *                       format: date-time
     *                       nullable: true
     *                       example: null
     *                     ownerId:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440001"
     *                     photos:
     *                       type: array
     *                       items:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440002"
     *                           url:
     *                             type: string
     *                             example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                           publicId:
     *                             type: string
     *                             nullable: true
     *                             example: "fotol_jay/abc123"
     *                           productId:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440000"
     *                           createdAt:
     *                             type: string
     *                             format: date-time
     *                             example: "2025-10-13T12:00:00.000Z"
     *                     views:
     *                       type: integer
     *                       example: 0
     *                     isVip:
     *                       type: boolean
     *                       example: false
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
     *                         example: "title"
     *                       message:
     *                         type: string
     *                         example: "Le titre doit contenir au moins 3 caractères"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     *       401:
     *         description: Non authentifié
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
     *                         example: "Non authentifié"
     *                       code:
     *                         type: string
     *                         example: "unauthenticated"
     *       403:
     *         description: Accès non autorisé - rôle insuffisant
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
     *                         example: "role"
     *                       message:
     *                         type: string
     *                         example: "Accès non autorisé , seule les vendeur sont autoriser"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     *       500:
     *         description: Erreur serveur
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
     *                         example: "server"
     *                       message:
     *                         type: string
     *                         example: "Erreur interne du serveur"
     *                       code:
     *                         type: string
     *                         example: "internal_error"
     */
    /**
     * @swagger
     * /products:
     *   post:
     *     summary: Créer un nouveau produit
     *     tags: [Produits]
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
     *               - title
     *               - description
     *               - price
     *               - condition
     *               - location
     *               - categoryId
     *               - photos
     *             properties:
     *               title:
     *                 type: string
     *                 minLength: 3
     *                 maxLength: 100
     *                 description: Titre du produit
     *                 example: "iPhone 15 Pro Max"
     *               description:
     *                 type: string
     *                 minLength: 5
     *                 maxLength: 1000
     *                 description: Description détaillée du produit
     *                 example: "iPhone 15 Pro Max 256GB en excellent état"
     *               price:
     *                 type: number
     *                 minimum: 0
     *                 maximum: 999999.99
     *                 description: Prix du produit
     *                 example: 1500000
     *               condition:
     *                 type: string
     *                 enum: [NEW, USED, REFURBISHED]
     *                 description: État du produit
     *                 example: "NEW"
     *               warrantyMonths:
     *                 type: integer
     *                 minimum: 0
     *                 maximum: 120
     *                 description: Durée de garantie en mois (optionnel)
     *                 example: 12
     *               stock:
     *                 type: integer
     *                 minimum: 1
     *                 maximum: 9999
     *                 description: Quantité en stock (défaut 1)
     *                 example: 5
     *               location:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 100
     *                 description: Localisation du produit
     *                 example: "Dakar, Plateau"
     *               categoryId:
     *                 type: string
     *                 format: uuid
     *                 description: ID de la catégorie
     *                 example: "550e8400-e29b-41d4-a716-446655440003"
     *               photos:
     *                 type: array
     *                 minItems: 1
     *                 maxItems: 3
     *                 items:
     *                   type: string
     *                 description: Liste des photos en base64 (1 à 3 photos)
     *                 example: ["data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+IRjWjBqO6O2mhP//Z"]
     *               isVIP:
     *                 type: boolean
     *                 description: Produit VIP (optionnel)
     *                 example: false
     *     responses:
     *       201:
     *         description: Produit créé avec succès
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
     *                     title:
     *                       type: string
     *                       example: "iPhone 15 Pro Max"
     *                     description:
     *                       type: string
     *                       example: "iPhone 15 Pro Max 256GB en excellent état"
     *                     price:
     *                       type: number
     *                       example: 1500000
     *                     condition:
     *                       type: string
     *                       enum: [NEW, USED, REFURBISHED]
     *                       example: "NEW"
     *                     warrantyMonths:
     *                       type: integer
     *                       nullable: true
     *                       example: 12
     *                     stock:
     *                       type: integer
     *                       example: 5
     *                     location:
     *                       type: string
     *                       example: "Dakar, Plateau"
     *                     categoryId:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440003"
     *                     status:
     *                       type: string
     *                       enum: [PENDING, VALIDATED, REJECTED, DELETED]
     *                       example: "PENDING"
     *                     publishedAt:
     *                       type: string
     *                       format: date-time
     *                       nullable: true
     *                       example: null
     *                     ownerId:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440001"
     *                     photos:
     *                       type: array
     *                       items:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440002"
     *                           url:
     *                             type: string
     *                             example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                           publicId:
     *                             type: string
     *                             nullable: true
     *                             example: "fotol_jay/abc123"
     *                           productId:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440000"
     *                           createdAt:
     *                             type: string
     *                             format: date-time
     *                             example: "2025-10-13T12:00:00.000Z"
     *                     views:
     *                       type: integer
     *                       example: 0
     *                     isVip:
     *                       type: boolean
     *                       example: false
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
     *                         example: "title"
     *                       message:
     *                         type: string
     *                         example: "Le titre doit contenir au moins 3 caractères"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     *       401:
     *         description: Non authentifié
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
     *                         example: "Non authentifié"
     *                       code:
     *                         type: string
     *                         example: "unauthenticated"
     *       403:
     *         description: Accès non autorisé - rôle insuffisant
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
     *                         example: "role"
     *                       message:
     *                         type: string
     *                         example: "Accès non autorisé , seule les vendeur sont autoriser"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     *       500:
     *         description: Erreur serveur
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
     *                         example: "server"
     *                       message:
     *                         type: string
     *                         example: "Erreur interne du serveur"
     *                       code:
     *                         type: string
     *                         example: "internal_error"
     */
    createProduct = async (req: Request, res: Response): Promise<void> => {
        try {
            const userRole = req.user?.role;
            if (userRole !== 'VENDEUR') {
                ResponseHandler.error(res, [{ field: "role", message: "Accès non autorisé , seule les vendeur  sont autoriser", code: "unauthorized" }], 403);
                return;
            }
            // Validation des données
            const validatedData = await import("../schemas/product.schema.js").then(m => m.createProductSchema.parse(req.body));

            // Appel du service
            const product = await this.productService.createProduct(validatedData, req.user?.id || '');

            ResponseHandler.success(res, product, 201);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products:
     *   get:
     *     summary: Récupérer tous les produits validés
     *     tags: [Produits]
     *     parameters:
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           minimum: 1
     *           default: 1
     *         description: Numéro de la page (pagination)
     *         example: 1
     *       - in: query
     *         name: limit
     *         schema:
     *           type: integer
     *           minimum: 1
     *           maximum: 100
     *           default: 20
     *         description: Nombre d'éléments par page
     *         example: 20
     *       - in: query
     *         name: search
     *         schema:
     *           type: string
     *           minLength: 2
     *           maxLength: 100
     *         description: Recherche par titre ou description
     *         example: "iPhone"
     *       - in: query
     *         name: category
     *         schema:
     *           type: string
     *           enum: [electronics, vehicles, real_estate, fashion, home, sports, books, other]
     *         description: Filtrer par catégorie (à implémenter)
     *         example: "electronics"
     *       - in: query
     *         name: vip_only
     *         schema:
     *           type: boolean
     *           default: false
     *         description: Afficher uniquement les produits VIP
     *         example: false
     *     responses:
     *       200:
     *         description: Liste des produits récupérée avec succès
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
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       title:
     *                         type: string
     *                         example: "iPhone 15 Pro Max"
     *                       description:
     *                         type: string
     *                         example: "iPhone 15 Pro Max 256GB en excellent état..."
     *                       status:
     *                         type: string
     *                         enum: [PENDING, VALIDATED, REJECTED, DELETED]
     *                         example: "VALIDATED"
     *                       publishedAt:
     *                         type: string
     *                         format: date-time
     *                         nullable: true
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       ownerId:
     *                         type: string
     *                         example: "550e8400-e29b-41d4-a716-446655440001"
     *                       owner:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440001"
     *                           name:
     *                             type: string
     *                             example: "John Doe"
     *                           email:
     *                             type: string
     *                             example: "john.doe@example.com"
     *                           phone:
     *                             type: string
     *                             example: "+221771234567"
     *                           role:
     *                             type: string
     *                             enum: [USER, ADMIN, MODERATOR]
     *                             example: "USER"
     *                           isVIP:
     *                             type: boolean
     *                             example: false
     *                           vipExpiry:
     *                             type: string
     *                             format: date-time
     *                             nullable: true
     *                             example: null
     *                           createdAt:
     *                             type: string
     *                             format: date-time
     *                             example: "2025-10-12T21:05:53.150Z"
     *                           updatedAt:
     *                             type: string
     *                             format: date-time
     *                             example: "2025-10-12T21:05:53.150Z"
     *                       photos:
     *                         type: array
     *                         items:
     *                           type: object
     *                           properties:
     *                             id:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440002"
     *                             url:
     *                               type: string
     *                               example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                             publicId:
     *                               type: string
     *                               nullable: true
     *                               example: "fotol_jay/abc123"
     *                             productId:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440000"
     *                             createdAt:
     *                               type: string
     *                               format: date-time
     *                               example: "2025-10-13T12:00:00.000Z"
     *                       views:
     *                         type: integer
     *                         example: 42
     *                       isVip:
     *                         type: boolean
     *                         example: false
     *                       createdAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       updatedAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                 pagination:
     *                   type: object
     *                   properties:
     *                     page:
     *                       type: integer
     *                       example: 1
     *                     limit:
     *                       type: integer
     *                       example: 20
     *                     total:
     *                       type: integer
     *                       example: 150
     *                     totalPages:
     *                       type: integer
     *                       example: 8
     */
    /**
     * @swagger
     * /products:
     *   get:
     *     summary: Récupérer tous les produits validés
     *     tags: [Produits]
     *     parameters:
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           minimum: 1
     *           default: 1
     *         description: Numéro de la page (pagination)
     *         example: 1
     *       - in: query
     *         name: limit
     *         schema:
     *           type: integer
     *           minimum: 1
     *           maximum: 100
     *           default: 20
     *         description: Nombre d'éléments par page
     *         example: 20
     *       - in: query
     *         name: search
     *         schema:
     *           type: string
     *           minLength: 2
     *           maxLength: 100
     *         description: Recherche par titre ou description
     *         example: "iPhone"
     *       - in: query
     *         name: vip_only
     *         schema:
     *           type: boolean
     *           default: false
     *         description: Afficher uniquement les produits VIP
     *         example: false
     *     responses:
     *       200:
     *         description: Liste des produits récupérée avec succès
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
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       title:
     *                         type: string
     *                         example: "iPhone 15 Pro Max"
     *                       description:
     *                         type: string
     *                         example: "iPhone 15 Pro Max 256GB en excellent état..."
     *                       status:
     *                         type: string
     *                         enum: [VALIDATED]
     *                         example: "VALIDATED"
     *                       publishedAt:
     *                         type: string
     *                         format: date-time
     *                         nullable: true
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       ownerId:
     *                         type: string
     *                         example: "550e8400-e29b-41d4-a716-446655440001"
     *                       owner:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440001"
     *                           name:
     *                             type: string
     *                             example: "John Doe"
     *                           email:
     *                             type: string
     *                             example: "john.doe@example.com"
     *                           phone:
     *                             type: string
     *                             example: "+221771234567"
     *                           role:
     *                             type: string
     *                             enum: [VENDEUR, ADMIN, MODERATOR]
     *                             example: "VENDEUR"
     *                           isVIP:
     *                             type: boolean
     *                             example: false
     *                       photos:
     *                         type: array
     *                         items:
     *                           type: object
     *                           properties:
     *                             id:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440002"
     *                             url:
     *                               type: string
     *                               example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                             publicId:
     *                               type: string
     *                               nullable: true
     *                               example: "fotol_jay/abc123"
     *                             productId:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440000"
     *                             createdAt:
     *                               type: string
     *                               format: date-time
     *                               example: "2025-10-13T12:00:00.000Z"
     *                       views:
     *                         type: integer
     *                         example: 42
     *                       isVip:
     *                         type: boolean
     *                         example: false
     *                       createdAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       updatedAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                 pagination:
     *                   type: object
     *                   properties:
     *                     page:
     *                       type: integer
     *                       example: 1
     *                     limit:
     *                       type: integer
     *                       example: 20
     *                     total:
     *                       type: integer
     *                       example: 150
     *                     totalPages:
     *                       type: integer
     *                       example: 8
     */
    getProducts = async (_req: Request, res: Response): Promise<void> => {
        try {
            const products = await this.productService.getProducts();
            ResponseHandler.success(res, products);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/validated:
     *   get:
     *     summary: Récupérer tous les produits validés (avec VIP en premier)
     *     tags: [Produits]
     *     responses:
     *       200:
     *         description: Liste des produits validés récupérée avec succès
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
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       title:
     *                         type: string
     *                         example: "iPhone 15 Pro Max"
     *                       description:
     *                         type: string
     *                         example: "iPhone 15 Pro Max 256GB en excellent état..."
     *                       status:
     *                         type: string
     *                         enum: [VALIDATED]
     *                         example: "VALIDATED"
     *                       isVip:
     *                         type: boolean
     *                         example: true
     */
    getValidatedProducts = async (_req: Request, res: Response): Promise<void> => {
        try {
            const products = await this.productService.getValidatedProducts();
            ResponseHandler.success(res, products);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/{id}:
     *   get:
     *     summary: Récupérer un produit par son ID
     *     tags: [Produits]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *         description: ID unique du produit
     *         example: "550e8400-e29b-41d4-a716-446655440000"
     *     responses:
     *       200:
     *         description: Produit trouvé et retourné avec succès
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
     *                     title:
     *                       type: string
     *                       example: "iPhone 15 Pro Max"
     *                     description:
     *                       type: string
     *                       example: "iPhone 15 Pro Max 256GB en excellent état..."
     *                     status:
     *                       type: string
     *                       enum: [PENDING, VALIDATED, REJECTED, DELETED]
     *                       example: "VALIDATED"
     *                     publishedAt:
     *                       type: string
     *                       format: date-time
     *                       nullable: true
     *                       example: "2025-10-13T12:00:00.000Z"
     *                     ownerId:
     *                       type: string
     *                       example: "550e8400-e29b-41d4-a716-446655440001"
     *                     owner:
     *                       type: object
     *                       properties:
     *                         id:
     *                           type: string
     *                           example: "550e8400-e29b-41d4-a716-446655440001"
     *                         name:
     *                           type: string
     *                           example: "John Doe"
     *                         email:
     *                           type: string
     *                           example: "john.doe@example.com"
     *                         phone:
     *                           type: string
     *                           example: "+221771234567"
     *                         role:
     *                           type: string
     *                           enum: [USER, ADMIN, MODERATOR]
     *                           example: "USER"
     *                         isVIP:
     *                           type: boolean
     *                           example: false
     *                         vipExpiry:
     *                           type: string
     *                           format: date-time
     *                           nullable: true
     *                           example: null
     *                         createdAt:
     *                           type: string
     *                           format: date-time
     *                           example: "2025-10-12T21:05:53.150Z"
     *                         updatedAt:
     *                           type: string
     *                           format: date-time
     *                           example: "2025-10-12T21:05:53.150Z"
     *                     photos:
     *                       type: array
     *                       items:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440002"
     *                           url:
     *                             type: string
     *                             example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                           publicId:
     *                             type: string
     *                             nullable: true
     *                             example: "fotol_jay/abc123"
     *                           productId:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440000"
     *                           createdAt:
     *                             type: string
     *                             format: date-time
     *                             example: "2025-10-13T12:00:00.000Z"
     *                     views:
     *                       type: integer
     *                       example: 42
     *                     isVip:
     *                       type: boolean
     *                       example: false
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
     *         description: Produit non trouvé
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
     *                         example: "product"
     *                       message:
     *                         type: string
     *                         example: "Produit non trouvé"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    getProductById = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.params.id;
            if (!id) {
                ResponseHandler.error(res, [{ field: "id", message: "ID invalide", code: "invalid_id" }], 400);
                return;
            }

            const product = await this.productService.getProductById(id);
            if (!product) {
                ResponseHandler.error(res, [{ field: "product", message: "Produit non trouvé", code: "not_found" }], 404);
                return;
            }

            ResponseHandler.success(res, product);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/moderator/pending:
     *   get:
     *     summary: Récupérer tous les produits en attente de modération
     *     tags: [Modération]
     *     security:
     *       - bearerAuth: []
     *       - cookieAuth: []
     *     responses:
     *       200:
     *         description: Liste des produits en attente récupérée avec succès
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
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       title:
     *                         type: string
     *                         example: "iPhone 15 Pro Max"
     *                       description:
     *                         type: string
     *                         example: "iPhone 15 Pro Max 256GB en excellent état..."
     *                       status:
     *                         type: string
     *                         enum: [PENDING, VALIDATED, REJECTED, DELETED]
     *                         example: "PENDING"
     *                       publishedAt:
     *                         type: string
     *                         format: date-time
     *                         nullable: true
     *                         example: null
     *                       ownerId:
     *                         type: string
     *                         example: "550e8400-e29b-41d4-a716-446655440001"
     *                       owner:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440001"
     *                           name:
     *                             type: string
     *                             example: "John Doe"
     *                           email:
     *                             type: string
     *                             example: "john.doe@example.com"
     *                           phone:
     *                             type: string
     *                             example: "+221771234567"
     *                           role:
     *                             type: string
     *                             enum: [USER, ADMIN, MODERATOR]
     *                             example: "USER"
     *                           isVIP:
     *                             type: boolean
     *                             example: false
     *                           vipExpiry:
     *                             type: string
     *                             format: date-time
     *                             nullable: true
     *                             example: null
     *                           createdAt:
     *                             type: string
     *                             format: date-time
     *                             example: "2025-10-12T21:05:53.150Z"
     *                           updatedAt:
     *                             type: string
     *                             format: date-time
     *                             example: "2025-10-12T21:05:53.150Z"
     *                       photos:
     *                         type: array
     *                         items:
     *                           type: object
     *                           properties:
     *                             id:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440002"
     *                             url:
     *                               type: string
     *                               example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                             publicId:
     *                               type: string
     *                               nullable: true
     *                               example: "fotol_jay/abc123"
     *                             productId:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440000"
     *                             createdAt:
     *                               type: string
     *                               format: date-time
     *                               example: "2025-10-13T12:00:00.000Z"
     *                       views:
     *                         type: integer
     *                         example: 0
     *                       isVip:
     *                         type: boolean
     *                         example: false
     *                       createdAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       updatedAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *       403:
     *         description: Accès non autorisé - rôle insuffisant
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
    getPendingProducts = async (req: Request, res: Response): Promise<void> => {
        try {
            // Vérifier que l'utilisateur est modérateur ou admin
            const userRole = req.user?.role;
            if (userRole !== 'MODERATOR' && userRole !== 'ADMIN') {
                ResponseHandler.error(res, [{ field: "auth", message: "Accès non autorisé", code: "unauthorized" }], 403);
                return;
            }

            const products = await this.productService.getPendingProducts();
            ResponseHandler.success(res, products);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/{id}/approve:
     *   put:
     *     summary: Approuver un produit en attente
     *     tags: [Modération]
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
     *         description: ID du produit à approuver
     *         example: "550e8400-e29b-41d4-a716-446655440000"
     *     responses:
     *       200:
     *         description: Produit approuvé avec succès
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
     *                     title:
     *                       type: string
     *                       example: "iPhone 15 Pro Max"
     *                     status:
     *                       type: string
     *                       enum: [PENDING, VALIDATED, REJECTED, DELETED]
     *                       example: "VALIDATED"
     *                     publishedAt:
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
     *       403:
     *         description: Accès non autorisé - rôle insuffisant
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
     *         description: Produit non trouvé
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
     *                         example: "product"
     *                       message:
     *                         type: string
     *                         example: "Produit non trouvé"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    approveProduct = async (req: Request, res: Response): Promise<void> => {
        try {
            // Vérifier que l'utilisateur est modérateur ou admin
            const userRole = req.user?.role;
            if (userRole !== 'MODERATOR' && userRole !== 'ADMIN') {
                ResponseHandler.error(res, [{ field: "auth", message: "Accès non autorisé", code: "unauthorized" }], 403);
                return;
            }

            const id = req.params.id;
            if (!id) {
                ResponseHandler.error(res, [{ field: "id", message: "ID invalide", code: "invalid_id" }], 400);
                return;
            }

            // Validation des données
            const validatedData = await import("../schemas/moderator.schema.js").then(m => m.approveProductSchema.parse({ id }));

            const product = await this.productService.approveProduct(validatedData.id, req.user?.id || '');
            ResponseHandler.success(res, product);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/{id}/reject:
     *   put:
     *     summary: Rejeter un produit en attente
     *     tags: [Modération]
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
     *         description: ID du produit à rejeter
     *         example: "550e8400-e29b-41d4-a716-446655440000"
     *     requestBody:
     *       required: false
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               reason:
     *                 type: string
     *                 maxLength: 500
     *                 description: Raison du rejet (optionnel)
     *                 example: "Contenu inapproprié - produit contrefait"
     *     responses:
     *       200:
     *         description: Produit rejeté avec succès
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
     *                     title:
     *                       type: string
     *                       example: "iPhone 15 Pro Max"
     *                     status:
     *                       type: string
     *                       enum: [PENDING, VALIDATED, REJECTED, DELETED]
     *                       example: "REJECTED"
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
     *                         example: "reason"
     *                       message:
     *                         type: string
     *                         example: "La raison ne peut pas dépasser 500 caractères"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     *       403:
     *         description: Accès non autorisé - rôle insuffisant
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
     *         description: Produit non trouvé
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
     *                         example: "product"
     *                       message:
     *                         type: string
     *                         example: "Produit non trouvé"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    rejectProduct = async (req: Request, res: Response): Promise<void> => {
        try {
            // Vérifier que l'utilisateur est modérateur ou admin
            const userRole = req.user?.role;
            if (userRole !== 'MODERATOR' && userRole !== 'ADMIN') {
                ResponseHandler.error(res, [{ field: "auth", message: "Accès non autorisé", code: "unauthorized" }], 403);
                return;
            }

            const id = req.params.id;
            if (!id) {
                ResponseHandler.error(res, [{ field: "id", message: "ID invalide", code: "invalid_id" }], 400);
                return;
            }

            // Validation des données
            const validatedData = await import("../schemas/moderator.schema.js").then(m => m.rejectProductSchema.parse({
                id,
                reason: req.body.reason
            }));

            const product = await this.productService.rejectProduct(validatedData.id, req.user?.id || '', validatedData.reason);
            ResponseHandler.success(res, product);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/category/{categoryId}:
     *   get:
     *     summary: Récupérer les produits d'une catégorie spécifique
     *     tags: [Produits]
     *     parameters:
     *       - in: path
     *         name: categoryId
     *         required: true
     *         schema:
     *           type: string
     *           format: uuid
     *         description: ID de la catégorie
     *         example: "550e8400-e29b-41d4-a716-446655440003"
     *     responses:
     *       200:
     *         description: Liste des produits de la catégorie récupérée avec succès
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
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       title:
     *                         type: string
     *                         example: "iPhone 15 Pro Max"
     *                       description:
     *                         type: string
     *                         example: "iPhone 15 Pro Max 256GB..."
     *                       price:
     *                         type: number
     *                         example: 1500000
     *                       condition:
     *                         type: string
     *                         enum: [NEW, USED, REFURBISHED]
     *                         example: "NEW"
     *                       warrantyMonths:
     *                         type: integer
     *                         nullable: true
     *                         example: 12
     *                       stock:
     *                         type: integer
     *                         example: 5
     *                       location:
     *                         type: string
     *                         example: "Dakar, Plateau"
     *                       categoryId:
     *                         type: string
     *                         example: "550e8400-e29b-41d4-a716-446655440003"
     *                       category:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440003"
     *                           name:
     *                             type: string
     *                             example: "Téléphones"
     *                           description:
     *                             type: string
     *                             nullable: true
     *                             example: "Smartphones et accessoires"
     *                       status:
     *                         type: string
     *                         enum: [VALIDATED]
     *                         example: "VALIDATED"
     *                       owner:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440001"
     *                           name:
     *                             type: string
     *                             example: "John Doe"
     *                           email:
     *                             type: string
     *                             example: "john.doe@example.com"
     *                           phone:
     *                             type: string
     *                             example: "+221771234567"
     *                           role:
     *                             type: string
     *                             enum: [VENDEUR, ADMIN, MODERATOR]
     *                             example: "VENDEUR"
     *                           isVIP:
     *                             type: boolean
     *                             example: false
     *                       photos:
     *                         type: array
     *                         items:
     *                           type: object
     *                           properties:
     *                             id:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440002"
     *                             url:
     *                               type: string
     *                               example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                             publicId:
     *                               type: string
     *                               nullable: true
     *                               example: "fotol_jay/abc123"
     *                             productId:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440000"
     *                             createdAt:
     *                               type: string
     *                               format: date-time
     *                               example: "2025-10-13T12:00:00.000Z"
     *                       isVip:
     *                         type: boolean
     *                         example: false
     *                       createdAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       updatedAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *       400:
     *         description: ID de catégorie invalide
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
     *                         example: "categoryId"
     *                       message:
     *                         type: string
     *                         example: "ID de catégorie invalide"
     *                       code:
     *                         type: string
     *                         example: "invalid_id"
     */
    getProductsByCategory = async (req: Request, res: Response): Promise<void> => {
        try {
            const categoryId = req.params.categoryId;
            if (!categoryId) {
                ResponseHandler.error(res, [{ field: "categoryId", message: "ID de catégorie invalide", code: "invalid_id" }], 400);
                return;
            }

            const products = await this.productService.getProductsByCategory(categoryId);
            ResponseHandler.success(res, products);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/condition/{condition}:
     *   get:
     *     summary: Récupérer les produits selon leur condition
     *     tags: [Produits]
     *     parameters:
     *       - in: path
     *         name: condition
     *         required: true
     *         schema:
     *           type: string
     *           enum: [NEW, USED, REFURBISHED]
     *         description: Condition du produit
     *         example: "NEW"
     *     responses:
     *       200:
     *         description: Liste des produits selon la condition récupérée avec succès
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
     *                         example: "550e8400-e29b-41d4-a716-446655440000"
     *                       title:
     *                         type: string
     *                         example: "iPhone 15 Pro Max"
     *                       description:
     *                         type: string
     *                         example: "iPhone 15 Pro Max 256GB..."
     *                       price:
     *                         type: number
     *                         example: 1500000
     *                       condition:
     *                         type: string
     *                         enum: [NEW, USED, REFURBISHED]
     *                         example: "NEW"
     *                       warrantyMonths:
     *                         type: integer
     *                         nullable: true
     *                         example: 12
     *                       stock:
     *                         type: integer
     *                         example: 5
     *                       location:
     *                         type: string
     *                         example: "Dakar, Plateau"
     *                       categoryId:
     *                         type: string
     *                         example: "550e8400-e29b-41d4-a716-446655440003"
     *                       category:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440003"
     *                           name:
     *                             type: string
     *                             example: "Téléphones"
     *                           description:
     *                             type: string
     *                             nullable: true
     *                             example: "Smartphones et accessoires"
     *                       status:
     *                         type: string
     *                         enum: [VALIDATED]
     *                         example: "VALIDATED"
     *                       owner:
     *                         type: object
     *                         properties:
     *                           id:
     *                             type: string
     *                             example: "550e8400-e29b-41d4-a716-446655440001"
     *                           name:
     *                             type: string
     *                             example: "John Doe"
     *                           email:
     *                             type: string
     *                             example: "john.doe@example.com"
     *                           phone:
     *                             type: string
     *                             example: "+221771234567"
     *                           role:
     *                             type: string
     *                             enum: [VENDEUR, ADMIN, MODERATOR]
     *                             example: "VENDEUR"
     *                           isVIP:
     *                             type: boolean
     *                             example: false
     *                       photos:
     *                         type: array
     *                         items:
     *                           type: object
     *                           properties:
     *                             id:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440002"
     *                             url:
     *                               type: string
     *                               example: "https://res.cloudinary.com/de2howlqr/image/upload/v1760351734/fotol_jay/abc123.jpg"
     *                             publicId:
     *                               type: string
     *                               nullable: true
     *                               example: "fotol_jay/abc123"
     *                             productId:
     *                               type: string
     *                               example: "550e8400-e29b-41d4-a716-446655440000"
     *                             createdAt:
     *                               type: string
     *                               format: date-time
     *                               example: "2025-10-13T12:00:00.000Z"
     *                       isVip:
     *                         type: boolean
     *                         example: false
     *                       createdAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *                       updatedAt:
     *                         type: string
     *                         format: date-time
     *                         example: "2025-10-13T12:00:00.000Z"
     *       400:
     *         description: Condition invalide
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
     *                         example: "condition"
     *                       message:
     *                         type: string
     *                         example: "Condition invalide"
     *                       code:
     *                         type: string
     *                         example: "invalid_condition"
     */
    getProductsByCondition = async (req: Request, res: Response): Promise<void> => {
        try {
            const condition = req.params.condition;
            const validConditions = ['NEW', 'USED', 'REFURBISHED'];

            if (!condition || !validConditions.includes(condition.toUpperCase())) {
                ResponseHandler.error(res, [{ field: "condition", message: "Condition invalide", code: "invalid_condition" }], 400);
                return;
            }

            const products = await this.productService.getProductsByCondition(condition.toUpperCase());
            ResponseHandler.success(res, products);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /products/{id}/stock:
     *   put:
     *     summary: Mettre à jour le stock d'un produit
     *     tags: [Produits]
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
     *         description: ID du produit
     *         example: "550e8400-e29b-41d4-a716-446655440000"
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - stock
     *             properties:
     *               stock:
     *                 type: integer
     *                 minimum: 1
     *                 maximum: 9999
     *                 description: Nouvelle quantité en stock
     *                 example: 10
     *     responses:
     *       200:
     *         description: Stock mis à jour avec succès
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
     *                     stock:
     *                       type: integer
     *                       example: 10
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
     *                         example: "stock"
     *                       message:
     *                         type: string
     *                         example: "Le stock doit être entre 1 et 9999"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     *       403:
     *         description: Accès non autorisé - seul le propriétaire peut modifier le stock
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
     *         description: Produit non trouvé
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
     *                         example: "product"
     *                       message:
     *                         type: string
     *                         example: "Produit non trouvé"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    updateProductStock = async (req: Request, res: Response): Promise<void> => {
        try {
            const id = req.params.id;
            if (!id) {
                ResponseHandler.error(res, [{ field: "id", message: "ID invalide", code: "invalid_id" }], 400);
                return;
            }

            // Validation des données
            const validatedData = await import("../schemas/product.schema.js").then(m => m.updateStockSchema.parse(req.body));

            // Vérifier que l'utilisateur est le propriétaire du produit
            const product = await this.productService.getProductById(id);
            if (!product) {
                ResponseHandler.error(res, [{ field: "product", message: "Produit non trouvé", code: "not_found" }], 404);
                return;
            }

            if (product.ownerId !== req.user?.id) {
                ResponseHandler.error(res, [{ field: "auth", message: "Accès non autorisé", code: "unauthorized" }], 403);
                return;
            }

            const updatedProduct = await this.productService.updateProductStock(id, validatedData.stock);
            ResponseHandler.success(res, {
                id: updatedProduct.id,
                stock: updatedProduct.stock,
                updatedAt: updatedProduct.updatedAt
            });
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };
}

