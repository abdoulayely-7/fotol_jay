import type { Request, Response } from "express";
import { TokenUtils } from "./TokenUtils.js";

export class AuthService {
    static refreshAccessToken(req: Request, res: Response): string | null {
        const refreshToken = req.cookies?.refreshToken;
        if (!refreshToken) {
            return null;
        }

        try {
            const decodedRefresh = TokenUtils.verifyRefreshToken(refreshToken);
            const userId = typeof decodedRefresh === 'string' ? decodedRefresh : (decodedRefresh as any).id;

            // Générer un nouveau token d'accès
            const newAccessToken = TokenUtils.generateAccessToken({ id: userId });

            // Mettre à jour le cookie accessToken
            res.cookie('accessToken', newAccessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 15 * 60 * 1000, // 15 minutes
            });

            return newAccessToken;
        } catch (err) {
            return null;
        }
    }
}