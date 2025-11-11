import 'dotenv/config';
import express from "express";
import cors from 'cors';
import cookieParser from "cookie-parser";
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { ProductController } from "./controllers/product.controller.js";
import { ProductService } from "./service/product.service.js";
import { ProductRepository } from "./repositories/product.repository.js";
import { CloudinaryService } from "./shared/index.js";
import { UserController } from "./controllers/user.controller.js";
import { UserService } from "./service/user.service.js";
import { UserRepository } from "./repositories/user.repository.js";
import { CategoryController } from "./controllers/category.controller.js";
import { CategoryService } from "./service/category.service.js";
import { CategoryRepository } from "./repositories/category.repository.js";
import productRoutes from "./routes/product.routes.js";
import userRoutes from "./routes/user.routes.js";
import categoryRoutes from "./routes/category.routes.js";

const app = express();

// Configuration Swagger
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Fotol Jay',
            version: '1.0.0',
            description: 'API pour l\'application Fotol Jay - Gestion des produits et utilisateurs',
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Serveur de développement',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
                cookieAuth: {
                    type: 'apiKey',
                    in: 'cookie',
                    name: 'accessToken',
                },
            },
        },
    },
    apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

const swaggerSpecs = swaggerJsdoc(swaggerOptions);

// Configuration CORS
app.use(cors({
    origin: function (origin, callback) {
        // Autoriser les requêtes sans origine (comme les appels d'API mobile ou Postman)
        if (!origin) return callback(null, true);

        // Liste des origines autorisées
        const allowedOrigins = ['http://localhost:4200', 'http://localhost:3002'];
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware pour parser les cookies
app.use(cookieParser());

// Middleware pour parser le JSON
app.use(express.json({ limit: '10mb' })); // Augmenter la limite pour les images base64

// Route Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

// Injection des dépendances pour les produits
const cloudinaryService = new CloudinaryService();
const productRepo = new ProductRepository();
const productService = new ProductService(productRepo, cloudinaryService);
const productController = new ProductController(productService);

// Injection des dépendances pour les utilisateurs
const userRepo = new UserRepository();
const userService = new UserService(userRepo);
const userController = new UserController(userService);

// Injection des dépendances pour les catégories
const categoryRepo = new CategoryRepository();
const categoryService = new CategoryService(categoryRepo);
const categoryController = new CategoryController(categoryService);

// Routes
app.use("/products", productRoutes(productController));
app.use("/auth", userRoutes(userController));
app.use("/categories", categoryRoutes(categoryController));

// Route de santé
app.get("/health", (req, res) => {
    console.log(cloudinaryService);

    res.json({ status: "OK", timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
