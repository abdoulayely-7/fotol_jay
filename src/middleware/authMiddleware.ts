import type {NextFunction, Request, Response} from "express";
import { TokenUtils, AuthService } from "../shared/index.js";

// meilleur pratique
declare global {
    namespace Express {
        interface Request {
            user?: { id: string; role?: string };
        }
    }
}

export class AuthMiddleware {
    static async authenticate(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            // Essayer d'abord le header Authorization
            let token = req.headers["authorization"]?.split(" ")[1];

            // Si pas de token dans le header, vérifier les cookies HTTP-only
            if (!token) {
                token = req.cookies?.accessToken;
            }

            if (!token) {
                // Essayer de rafraîchir le token avec le refresh token
                const newAccessToken = AuthService.refreshAccessToken(req, res);
                if (newAccessToken) {
                    token = newAccessToken;
                } else {
                    res.status(401).json({
                        status: "error",
                        data: null,
                        errors: [{ field: "token", message: "Token manquant ou invalide", code: "unauthorized" }]
                    });
                    return;
                }
            }

            const decoded = TokenUtils.verifyAccessToken(token || '');
            const userId = typeof decoded === 'string' ? decoded : (decoded as any).id || '';

            // Récupérer le rôle de l'utilisateur depuis la base de données
            const prisma = (await import("../prisma/client.js")).default;
            const user = await prisma.user.findUnique({
                where: { id: userId },
                select: { role: true }
            });

            req.user = {
                id: userId,
                role: user?.role || 'USER'
            };

            next();
        } catch (err: any) {
            res.status(401).json({
                status: "error",
                data: null,
                errors: [{ field: "token", message: "Token invalide ou expiré", code: "unauthorized" }]
            });
        }
    }
}