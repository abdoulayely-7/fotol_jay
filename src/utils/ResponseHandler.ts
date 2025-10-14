import type { Response } from "express";
import { ZodError } from "zod";
import { formatZodError } from "../shared/index.js";

export class ResponseHandler {
    static success(res: Response, data: any, statusCode = 200) {
        return res.status(statusCode).json({
            status: "success",
            data,
            errors: []
        });
    }

    static error(res: Response, errors: Array<{ field: string | null, message: string, code: string }>, statusCode = 400) {
        return res.status(statusCode).json({
            status: "error",
            data: null,
            errors
        });
    }

    static zodError(res: Response, err: ZodError, statusCode = 400) {
        const formatted = formatZodError(err);
        return this.error(res, formatted, statusCode);
    }

    static handle(res: Response, err: any) {
        if (err instanceof ZodError) return this.zodError(res, err);
        if (err.code === "NOT_FOUND") {
            return this.error(
                res,
                [{ field: "id", message: "Resource not found", code: "not_found" }],
                404
            );
        }

        // Déterminer le champ en fonction du message d'erreur
        let field: string | null = null;
        const message = err.message;

        if (message.includes("email")) {
            field = "email";
        } else if (message.includes("phone")) {
            field = "phone";
        }

        return this.error(res, [{ field, message: err.message, code: "validation_error" }]);
    }
}
