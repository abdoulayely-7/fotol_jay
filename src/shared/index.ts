// Éléments partagés entre les modules

export { ErreurMessages } from '../utils/erreurMessage.js';
export { formatZodError } from '../utils/FormaterErreurZod.js';
export { ResponseHandler } from '../utils/ResponseHandler.js';
export { TokenUtils } from '../utils/TokenUtils.js';
export { AuthService } from '../utils/AuthService.js';
export { CloudinaryService } from '../utils/cloudinary.service.js';

// Constantes globales
export const APP_CONFIG = {
    PORT: process.env.PORT || 3000,
    NODE_ENV: process.env.NODE_ENV || 'development',
    JWT_SECRET: process.env.JWT_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
    DATABASE_URL: process.env.DATABASE_URL,
    CLOUDINARY_URL: process.env.CLOUDINARY_URL,
} as const;

// Helpers utilitaires
export class ValidationHelper {
    static isValidUUID(uuid: string): boolean {
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        return uuidRegex.test(uuid);
    }

    static sanitizeString(str: string): string {
        return str.trim().replace(/[<>]/g, '');
    }
}

export class DateHelper {
    static formatDate(date: Date): string {
        return date.toISOString().split('T')[0] || '';
    }

    static formatDateTime(date: Date): string {
        return date.toISOString();
    }
}