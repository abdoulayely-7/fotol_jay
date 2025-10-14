import { Router } from "express";
import { CategoryController } from "../controllers/category.controller.js";
import { AuthMiddleware } from "../middleware/authMiddleware.js";

export default (controller: CategoryController) => {
    const router = Router();

    // Routes publiques (lecture seule)
    router.get("/", controller.getCategories);
    router.get("/:id", controller.getCategoryById);

    // Routes admin uniquement
    router.post("/", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.createCategory);
    router.put("/:id", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.updateCategory);
    router.delete("/:id", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.deleteCategory);

    return router;
};