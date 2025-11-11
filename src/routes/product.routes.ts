import { Router } from "express";
import { ProductController } from "../controllers/product.controller.js";
import { AuthMiddleware } from "../middleware/authMiddleware.js";

export default (controller: ProductController) => {
    const router = Router();

    // Routes publiques
    router.get("/", controller.getProducts);
    router.get("/validated", controller.getValidatedProducts);
    router.get("/:id", controller.getProductById);
    router.get("/category/:categoryId", controller.getProductsByCategory);
    router.get("/condition/:condition", controller.getProductsByCondition);

    // Routes utilisateurs authentifiés
    router.post("/", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.createProduct);
    router.put("/:id/stock", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.updateProductStock);

    // Routes modérateur/admin
    router.get("/moderator/pending", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.getPendingProducts);
    router.put("/:id/approve", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.approveProduct);
    router.put("/:id/reject", (req, res, next) => AuthMiddleware.authenticate(req, res, next), controller.rejectProduct);

    return router;
};

