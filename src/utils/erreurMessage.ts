export const ErreurMessages = {
    // Tâches
    missingTaskName: "Le titre de la tâche est obligatoire",
    invalidTaskName: "Le titre de la tâche doit être une chaîne de caractères valide",
    invalidDescription: "La description doit être une chaîne de caractères",
    invalidEtat: "L'état doit être PENDING, IN_PROGRESS ou COMPLETED",
    missingEtat: "L'état de la tâche est obligatoire",

    // Validation Zod
    requiredField: "Ce champ est obligatoire",
    invalidString: "Ce champ doit être une chaîne de caractères",
    invalidNumber: "Ce champ doit être un nombre",
    invalidBoolean: "Ce champ doit être vrai ou faux",
    stringTooShort: "Ce champ est trop court",
    stringTooLong: "Ce champ est trop long",
    numberTooSmall: "Ce nombre est trop petit",
    numberTooBig: "Ce nombre est trop grand",
    arrayTooBig: "Trop d'éléments dans la liste",

    // Authentification
    unauthorized: "Non authentifié",
    invalidToken: "Token invalide ou expiré",
    refreshTokenInvalid: "Token de rafraîchissement invalide",

    // Ressources
    notFound: "Ressource non trouvée",
    invalidId: "ID invalide",

    // Produits
    titleTooShort: "Le titre doit contenir au moins 3 caractères",
    descriptionTooShort: "La description est trop courte",
    minPhotosRequired: "Au moins une photo est obligatoire",
    maxPhotosExceeded: "Vous ne pouvez envoyer que 3 photos maximum",

    // Utilisateurs
    emailAlreadyExists: "Un utilisateur avec cet email existe déjà",
    phoneAlreadyExists: "Un utilisateur avec ce numéro de téléphone existe déjà",
    invalidCredentials: "Email ou mot de passe incorrect",
};
