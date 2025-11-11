import type {CreateProductInput} from "../schemas/product.schema.js";
import type {Product} from "@prisma/client";

export interface IProductService {
    createProduct(data: CreateProductInput, userId: string): Promise<Product>;
    getProducts(): Promise<Product[]>;
    getValidatedProducts(): Promise<Product[]>;
    getProductById(id: string): Promise<Product | null>;
    getProductsByCategory(categoryId: string): Promise<Product[]>;
    getProductsByCondition(condition: string): Promise<Product[]>;
    updateProductStock(id: string, stock: number): Promise<Product>;
    approveProduct(id: string, moderatorId: string): Promise<Product>;
    rejectProduct(id: string, moderatorId: string, reason?: string): Promise<Product>;
    getPendingProducts(): Promise<Product[]>;
}

export interface PhotoUploadResult {
    url: string;
    publicId: string;
}
