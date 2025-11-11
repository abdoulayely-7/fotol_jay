import type {IProductService} from "./IProductService.js";
import type {IProductRepository} from "../repositories/IProductRepository.js";
import type {CreateProductInput} from "../schemas/product.schema.js";
import type {PhotoUploadResult, PhotoData} from "../types/index.js";

export class ProductService implements IProductService {
    constructor(private repo: IProductRepository, private uploader: any) {} // CloudinaryService ou autre

    async createProduct(data: CreateProductInput, userId: string) {
        // Upload des photos
        const uploadedPhotos: PhotoUploadResult[] = await Promise.all(
            data.photos.map((photo: string) => this.uploader.upload(photo))
        );

        const photoData: PhotoData[] = uploadedPhotos.map(({ url, publicId }) => ({ url, publicId }));

        return this.repo.createProduct({
            title: data.title,
            description: data.description,
            price: data.price,
            condition: data.condition,
            warrantyMonths: data.warrantyMonths || null,
            stock: data.stock,
            location: data.location,
            categoryId: data.categoryId,
            photos: photoData,
            isVIP: data.isVIP || false
        }, userId);
    }

    async getProducts() {
        return this.repo.getProducts();
    }

    async getValidatedProducts() {
        return this.repo.getValidatedProducts();
    }

    async getProductById(id: string) {
        return this.repo.getProductById(id);
    }

    async approveProduct(id: string, moderatorId: string) {
        return this.repo.approveProduct(id, moderatorId);
    }

    async rejectProduct(id: string, moderatorId: string, reason?: string) {
        return this.repo.rejectProduct(id, moderatorId, reason);
    }

    async getPendingProducts() {
        return this.repo.getPendingProducts();
    }

    async getProductsByCategory(categoryId: string) {
        return this.repo.getProductsByCategory(categoryId);
    }

    async getProductsByCondition(condition: string) {
        return this.repo.getProductsByCondition(condition);
    }

    async updateProductStock(id: string, stock: number) {
        return this.repo.updateProductStock(id, stock);
    }
}
