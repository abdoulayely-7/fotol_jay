import type {IProductRepository} from "./IProductRepository.js";
import type {CreateProductData} from "../types/index.js";
import prisma from "../prisma/client.js";

export class ProductRepository implements IProductRepository {
    async createProduct(data: CreateProductData, userId: string) {
        return prisma.product.create({
            data: {
                title: data.title,
                description: data.description,
                price: data.price,
                condition: data.condition,
                warrantyMonths: data.warrantyMonths || null,
                stock: data.stock,
                location: data.location,
                categoryId: data.categoryId,
                isVip: data.isVIP || false,
                ownerId: userId.toString(),
                photos: {
                    create: data.photos.map(({ url, publicId }) => ({ url, publicId })),
                },
            },
            include: { photos: true },
        });
    }

    async getProducts() {
        return prisma.product.findMany({
            where: { status: "VALIDATED" },
            include: {
                photos: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                        isVIP: true,
                        vipExpiry: true,
                        createdAt: true,
                        updatedAt: true,
                    }
                }
            },
            orderBy: { isVip: "desc" },
        });
    }

    async getValidatedProducts() {
        return prisma.product.findMany({
            where: { status: "VALIDATED" },
            include: {
                photos: true,
                category: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                        isVIP: true,
                        vipExpiry: true,
                        createdAt: true,
                        updatedAt: true,
                    }
                }
            },
            orderBy: { isVip: "desc" },
        });
    }

    async getProductById(id: string) {
        return prisma.product.findUnique({
            where: { id: id.toString() },
            include: {
                photos: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                        isVIP: true,
                        vipExpiry: true,
                        createdAt: true,
                        updatedAt: true,
                    }
                }
            },
        });
    }

    async approveProduct(id: string, moderatorId: string) {
        return prisma.product.update({
            where: { id: id.toString() },
            data: {
                status: "VALIDATED",
                publishedAt: new Date(),
            },
            include: { photos: true, owner: true },
        });
    }

    async rejectProduct(id: string, moderatorId: string, reason?: string) {
        return prisma.product.update({
            where: { id: id.toString() },
            data: {
                status: "REJECTED",
            },
            include: { photos: true, owner: true },
        });
    }

    async getPendingProducts() {
        return prisma.product.findMany({
            where: { status: "PENDING" },
            include: { photos: true, owner: true },
            orderBy: { createdAt: "desc" },
        });
    }

    async getProductsByCategory(categoryId: string) {
        return prisma.product.findMany({
            where: {
                categoryId: categoryId.toString(),
                status: "VALIDATED"
            },
            include: {
                photos: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                        isVIP: true,
                        vipExpiry: true,
                        createdAt: true,
                        updatedAt: true,
                    }
                },
                category: true
            },
            orderBy: { isVip: "desc" },
        });
    }

    async getProductsByCondition(condition: string) {
        return prisma.product.findMany({
            where: {
                condition: condition as any,
                status: "VALIDATED"
            },
            include: {
                photos: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                        isVIP: true,
                        vipExpiry: true,
                        createdAt: true,
                        updatedAt: true,
                    }
                },
                category: true
            },
            orderBy: { isVip: "desc" },
        });
    }

    async updateProductStock(id: string, stock: number) {
        return prisma.product.update({
            where: { id: id.toString() },
            data: { stock },
            include: {
                photos: true,
                owner: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                        isVIP: true,
                        vipExpiry: true,
                        createdAt: true,
                        updatedAt: true,
                    }
                },
                category: true
            },
        });
    }
}
