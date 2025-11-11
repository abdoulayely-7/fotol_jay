import type { Request, Response } from "express";
import type { IUserService } from "../service/IUserService.js";
import { ResponseHandler } from "../shared/index.js";

/**
 * @swagger
 * tags:
 *   - name: Authentification
 *     description: Gestion de l'authentification et des utilisateurs
 */

export class UserController {
    constructor(private userService: IUserService) {}

    /**
     * @swagger
     * /auth/register:
     *   post:
     *     summary: Inscription d'un nouvel utilisateur
     *     tags: [Authentification]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *               - email
     *               - phone
     *               - password
     *             properties:
     *               name:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 100
     *                 description: Le nom de l'utilisateur (2-100 caractères)
     *                 example: "John Doe"
     *               email:
     *                 type: string
     *                 format: email
     *                 description: Adresse email unique et valide
     *                 example: "john.doe@example.com"
     *               phone:
     *                 type: string
     *                 minLength: 9
     *                 maxLength: 15
     *                 pattern: '^[0-9+\-\s()]+$'
     *                 description: Numéro de téléphone unique (format international accepté)
     *                 example: "+221771234567"
     *               password:
     *                 type: string
     *                 minLength: 6
     *                 maxLength: 128
     *                 description: Mot de passe sécurisé (minimum 6 caractères)
     *                 example: "SecurePass123!"
     *               role:
     *                 type: string
     *                 enum: [USER, ADMIN, MODERATOR]
     *                 default: USER
     *                 description: Rôle de l'utilisateur dans le système
     *                 example: "USER"
     *     responses:
     *       201:
     *         description: Utilisateur créé avec succès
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
     *                       description: ID unique de l'utilisateur
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "John Doe"
     *                     email:
     *                       type: string
     *                       example: "john.doe@example.com"
     *                     phone:
     *                       type: string
     *                       example: "+221771234567"
     *                     role:
     *                       type: string
     *                       enum: [USER, ADMIN, MODERATOR]
     *                       example: "USER"
     *                     isVIP:
     *                       type: boolean
     *                       example: false
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *       400:
     *         description: Données invalides ou contraintes violées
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
     *                         example: "email"
     *                       message:
     *                         type: string
     *                         example: "Un utilisateur avec cet email existe déjà"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     */
    /**
     * @swagger
     * /auth/register:
     *   post:
     *     summary: Inscription d'un nouvel utilisateur
     *     tags: [Authentification]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *               - email
     *               - phone
     *               - password
     *             properties:
     *               name:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 100
     *                 description: Le nom complet de l'utilisateur
     *                 example: "John Doe"
     *               email:
     *                 type: string
     *                 format: email
     *                 description: Adresse email unique et valide
     *                 example: "john.doe@example.com"
     *               phone:
     *                 type: string
     *                 minLength: 9
     *                 maxLength: 15
     *                 pattern: '^[0-9+\-\s()]+$'
     *                 description: Numéro de téléphone unique
     *                 example: "+221771234567"
     *               password:
     *                 type: string
     *                 minLength: 6
     *                 maxLength: 128
     *                 description: Mot de passe sécurisé
     *                 example: "SecurePass123!"
     *               location:
     *                 type: string
     *                 minLength: 2
     *                 maxLength: 100
     *                 description: Localisation de l'utilisateur
     *                 example: "Dakar, Plateau"
     *     responses:
     *       201:
     *         description: Utilisateur créé avec succès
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
     *                       description: ID unique de l'utilisateur
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "John Doe"
     *                     email:
     *                       type: string
     *                       example: "john.doe@example.com"
     *                     phone:
     *                       type: string
     *                       example: "+221771234567"
     *                     role:
     *                       type: string
     *                       enum: [VENDEUR, ADMIN, MODERATOR]
     *                       example: "VENDEUR"
     *                     location:
     *                       type: string
     *                       example: "Dakar, Plateau"
     *                     isVIP:
     *                       type: boolean
     *                       example: false
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                 errors:
     *                   type: array
     *                   example: []
     *       400:
     *         description: Données invalides ou contraintes violées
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
     *                         example: "email"
     *                       message:
     *                         type: string
     *                         example: "Un utilisateur avec cet email existe déjà"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     */
    register = async (req: Request, res: Response): Promise<void> => {
        try {
            const validatedData = await import("../schemas/user.schema.js").then(m => m.registerUserSchema.parse(req.body));

            const user = await this.userService.registerUser(validatedData);

            ResponseHandler.success(res, {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                location: user.location,
                isVIP: user.isVIP,
                createdAt: user.createdAt,
            }, 201);
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /auth/login:
     *   post:
     *     summary: Connexion d'un utilisateur
     *     tags: [Authentification]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - email
     *               - password
     *             properties:
     *               email:
     *                 type: string
     *                 format: email
     *                 description: Adresse email de l'utilisateur
     *                 example: "john.doe@example.com"
     *               password:
     *                 type: string
     *                 minLength: 1
     *                 description: Mot de passe de l'utilisateur
     *                 example: "SecurePass123!"
     *     responses:
     *       200:
     *         description: Connexion réussie avec tokens HTTP-only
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
     *                     user:
     *                       type: object
     *                       properties:
     *                         id:
     *                           type: string
     *                           example: "550e8400-e29b-41d4-a716-446655440000"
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
     *         headers:
     *           Set-Cookie:
     *             schema:
     *               type: string
     *               example: accessToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=900, refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=604800
     *             description: Tokens JWT stockés dans des cookies HTTP-only sécurisés
     *       400:
     *         description: Identifiants invalides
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
     *                         example: null
     *                       message:
     *                         type: string
     *                         example: "Email ou mot de passe incorrect"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     */
    /**
     * @swagger
     * /auth/login:
     *   post:
     *     summary: Connexion d'un utilisateur
     *     tags: [Authentification]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - email
     *               - password
     *             properties:
     *               email:
     *                 type: string
     *                 format: email
     *                 description: Adresse email de l'utilisateur
     *                 example: "john.doe@example.com"
     *               password:
     *                 type: string
     *                 minLength: 1
     *                 description: Mot de passe de l'utilisateur
     *                 example: "SecurePass123!"
     *     responses:
     *       200:
     *         description: Connexion réussie avec tokens HTTP-only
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
     *                     user:
     *                       type: object
     *                       properties:
     *                         id:
     *                           type: string
     *                           example: "550e8400-e29b-41d4-a716-446655440000"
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
     *                           enum: [VENDEUR, ADMIN, MODERATOR]
     *                           example: "VENDEUR"
     *                         location:
     *                           type: string
     *                           example: "Dakar, Plateau"
     *                         isVIP:
     *                           type: boolean
     *                           example: false
     *                 errors:
     *                   type: array
     *                   example: []
     *         headers:
     *           Set-Cookie:
     *             schema:
     *               type: string
     *               example: accessToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=900, refreshToken=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=604800
     *             description: Tokens JWT stockés dans des cookies HTTP-only sécurisés
     *       400:
     *         description: Identifiants invalides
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
     *                         example: null
     *                       message:
     *                         type: string
     *                         example: "Email ou mot de passe incorrect"
     *                       code:
     *                         type: string
     *                         example: "validation_error"
     */
    login = async (req: Request, res: Response): Promise<void> => {
        try {
            const validatedData = await import("../schemas/user.schema.js").then(m => m.loginUserSchema.parse(req.body));

            const result = await this.userService.loginUser(validatedData);

            // Définir les cookies HTTP-only pour les tokens
            res.cookie('accessToken', result.accessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 15 * 60 * 1000, // 15 minutes
            });

            res.cookie('refreshToken', result.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 jours
            });

            ResponseHandler.success(res, {
                user: {
                    id: result.user.id,
                    name: result.user.name,
                    email: result.user.email,
                    phone: result.user.phone,
                    role: result.user.role,
                    location: result.user.location,
                    isVIP: result.user.isVIP,
                },
            });
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /auth/profile:
     *   get:
     *     summary: Récupérer le profil de l'utilisateur connecté
     *     tags: [Authentification]
     *     security:
     *       - bearerAuth: []
     *       - cookieAuth: []
     *     responses:
     *       200:
     *         description: Profil récupéré avec succès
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
     *                       description: ID unique de l'utilisateur
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "John Doe"
     *                     email:
     *                       type: string
     *                       example: "john.doe@example.com"
     *                     phone:
     *                       type: string
     *                       example: "+221771234567"
     *                     role:
     *                       type: string
     *                       enum: [USER, ADMIN, MODERATOR]
     *                       example: "USER"
     *                     isVIP:
     *                       type: boolean
     *                       example: false
     *                     vipExpiry:
     *                       type: string
     *                       format: date-time
     *                       nullable: true
     *                       example: null
     *                       description: Date d'expiration du statut VIP
     *                     createdAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *                     updatedAt:
     *                       type: string
     *                       format: date-time
     *                       example: "2025-10-13T12:00:00.000Z"
     *       401:
     *         description: Token manquant ou invalide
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
     *                         example: "token"
     *                       message:
     *                         type: string
     *                         example: "Token manquant ou invalide"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     *       404:
     *         description: Utilisateur non trouvé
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
     *                         example: "user"
     *                       message:
     *                         type: string
     *                         example: "Utilisateur non trouvé"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    /**
     * @swagger
     * /auth/profile:
     *   get:
     *     summary: Récupérer le profil de l'utilisateur connecté
     *     tags: [Authentification]
     *     security:
     *       - bearerAuth: []
     *       - cookieAuth: []
     *     responses:
     *       200:
     *         description: Profil récupéré avec succès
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
     *                       description: ID unique de l'utilisateur
     *                       example: "550e8400-e29b-41d4-a716-446655440000"
     *                     name:
     *                       type: string
     *                       example: "John Doe"
     *                     email:
     *                       type: string
     *                       example: "john.doe@example.com"
     *                     phone:
     *                       type: string
     *                       example: "+221771234567"
     *                     role:
     *                       type: string
     *                       enum: [VENDEUR, ADMIN, MODERATOR]
     *                       example: "VENDEUR"
     *                     location:
     *                       type: string
     *                       example: "Dakar, Plateau"
     *                     isVIP:
     *                       type: boolean
     *                       example: false
     *                     vipExpiry:
     *                       type: string
     *                       format: date-time
     *                       nullable: true
     *                       example: null
     *                       description: Date d'expiration du statut VIP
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
     *       401:
     *         description: Token manquant ou invalide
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
     *                         example: "token"
     *                       message:
     *                         type: string
     *                         example: "Token manquant ou invalide"
     *                       code:
     *                         type: string
     *                         example: "unauthorized"
     *       404:
     *         description: Utilisateur non trouvé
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
     *                         example: "user"
     *                       message:
     *                         type: string
     *                         example: "Utilisateur non trouvé"
     *                       code:
     *                         type: string
     *                         example: "not_found"
     */
    getProfile = async (req: Request, res: Response): Promise<void> => {
        try {
            const userId = req.user?.id;
            if (!userId) {
                ResponseHandler.error(res, [{ field: "auth", message: "Non authentifié", code: "unauthorized" }], 401);
                return;
            }

            const user = await this.userService.getUserById(userId);
            if (!user) {
                ResponseHandler.error(res, [{ field: "user", message: "Utilisateur non trouvé", code: "not_found" }], 404);
                return;
            }

            ResponseHandler.success(res, {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                isVIP: user.isVIP,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
            });
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };

    /**
     * @swagger
     * /auth/logout:
     *   post:
     *     summary: Déconnexion de l'utilisateur
     *     tags: [Authentification]
     *     responses:
     *       200:
     *         description: Déconnexion réussie - cookies supprimés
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
     *                     message:
     *                       type: string
     *                       example: "Déconnexion réussie"
     *                       description: Message de confirmation
     *         headers:
     *           Set-Cookie:
     *             schema:
     *               type: string
     *               example: accessToken=; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=0, refreshToken=; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=0
     *             description: Cookies supprimés (Max-Age=0)
     */
    /**
     * @swagger
     * /auth/logout:
     *   post:
     *     summary: Déconnexion de l'utilisateur
     *     tags: [Authentification]
     *     responses:
     *       200:
     *         description: Déconnexion réussie - cookies supprimés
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
     *                     message:
     *                       type: string
     *                       example: "Déconnexion réussie"
     *                       description: Message de confirmation
     *                 errors:
     *                   type: array
     *                   example: []
     *         headers:
     *           Set-Cookie:
     *             schema:
     *               type: string
     *               example: accessToken=; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=0, refreshToken=; Path=/; HttpOnly; Secure; SameSite=strict; Max-Age=0
     *             description: Cookies supprimés (Max-Age=0)
     */
    logout = async (req: Request, res: Response): Promise<void> => {
        try {
            // Supprimer les cookies HTTP-only
            res.clearCookie('accessToken', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
            });

            res.clearCookie('refreshToken', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
            });

            ResponseHandler.success(res, { message: "Déconnexion réussie" });
        } catch (err: any) {
            ResponseHandler.handle(res, err);
        }
    };
}