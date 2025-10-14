import { Router } from "express";
import { UserController } from "../controllers/user.controller.js";
import { AuthMiddleware } from "../middleware/authMiddleware.js";

export default (controller: UserController) => {
    const router = Router();

    // Routes publiques
    router.post("/register", controller.register);
    router.post("/login", controller.login);

    // Routes protégées
    router.get("/profile", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.getProfile);
    router.post("/logout", controller.logout);

    return router;
};