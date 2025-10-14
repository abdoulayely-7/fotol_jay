import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET!;

export class TokenUtils {
    static generateAccessToken(payload: object): string {
        return jwt.sign(payload, JWT_SECRET, { expiresIn: "15m" });
    }

    static generateRefreshToken(payload: object) {
        return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: "7d" });
    }

    static verifyAccessToken(token: string) {
        return jwt.verify(token, JWT_SECRET);
    }

    static verifyRefreshToken(token: string) {
        return jwt.verify(token, JWT_REFRESH_SECRET);
    }
}
