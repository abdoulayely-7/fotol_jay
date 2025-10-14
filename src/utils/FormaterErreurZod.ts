import { ZodError } from "zod";
// import { ErreurMessages } from "../shared/index.js";

export function formatZodError(err: ZodError) {
    return err.issues.map(issue => {
        let message = issue.message;
        let code = issue.code;

        // Récupérer le nom du champ pour des messages plus clairs
        const fieldName = issue.path.length > 0 ? String(issue.path[issue.path.length - 1]) : 'champ';

        // Messages d'erreur en français clairs et spécifiques
        if (code === "invalid_type") {
            if (message.includes("expected string, received undefined")) {
                message = `${fieldName} est obligatoire`;
            } else if (message.includes("expected string")) {
                message = `${fieldName} doit être un texte`;
            } else if (message.includes("expected number")) {
                message = `${fieldName} doit être un nombre`;
            } else if (message.includes("expected boolean")) {
                message = `${fieldName} doit être vrai ou faux`;
            } else {
                message = `${fieldName} a un type invalide`;
            }
        } else if (code === "too_small") {
            if (message.includes("string")) {
                const minLength = (issue as any).minimum || 1;
                message = `${fieldName} doit contenir au moins ${minLength} caractère${minLength > 1 ? 's' : ''}`;
            } else if (message.includes("number")) {
                const minValue = (issue as any).minimum || 0;
                message = `${fieldName} doit être au minimum ${minValue}`;
            } else if (message.includes("array")) {
                const minItems = (issue as any).minimum || 1;
                message = `${fieldName} doit contenir au moins ${minItems} élément${minItems > 1 ? 's' : ''}`;
            }
        } else if (code === "too_big") {
            if (message.includes("string")) {
                const maxLength = (issue as any).maximum || 100;
                message = `${fieldName} ne peut pas dépasser ${maxLength} caractère${maxLength > 1 ? 's' : ''}`;
            } else if (message.includes("number")) {
                const maxValue = (issue as any).maximum || 100;
                message = `${fieldName} doit être au maximum ${maxValue}`;
            } else if (message.includes("array")) {
                const maxItems = (issue as any).maximum || 10;
                message = `${fieldName} ne peut pas contenir plus de ${maxItems} élément${maxItems > 1 ? 's' : ''}`;
            }
        } else if (code === "invalid_value") {
            // Pour les enums et valeurs invalides
            const issueAny = issue as any;
            if (issueAny.options) {
                const allowedValues = issueAny.options.map((val: any) => `"${val}"`).join(" | ");
                message = `Valeur invalide pour ${fieldName} : attendu ${allowedValues}`;
            } else if (issueAny.expected) {
                message = `Valeur invalide pour ${fieldName} : attendu "${issueAny.expected}"`;
            } else {
                message = `${fieldName} a une valeur invalide`;
            }
        } else if (code === "custom") {
            // Garder le message personnalisé
            message = issue.message;
        } else {
            message = `${fieldName} est invalide`;
        }

        return {
            field: issue.path.length > 0 ? issue.path.join(".") : null,
            message,
            code: code as string
        };
    });
}
