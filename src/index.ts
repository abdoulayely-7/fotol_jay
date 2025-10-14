import express from "express";
import { ProductController } from "./controllers/product.controller.js";
import { ProductService } from "./service/product.service.js";
import { ProductRepository } from "./repositories/product.repository.js";
import { CloudinaryService } from "./utils/cloudinary.service.js";
import productRoutes from "./routes/product.routes.js";

const app = express();
app.use(express.json());

// Injection des dépendances
const cloudinaryService = new CloudinaryService();
const productRepo = new ProductRepository();
const productService = new ProductService(productRepo, cloudinaryService);
const productController = new ProductController(productService);

// Routes
app.use("/products", productRoutes(productController));

app.listen(3000, () => console.log("Server running on port 3000"));
