// Types partagés dans toute l'application

export interface ApiResponse<T = any> {
    status: 'success' | 'error';
    data: T | null;
    errors: Array<{
        field: string | null;
        message: string;
        code: string;
    }>;
}

export interface PhotoData {
    url: string;
    publicId: string;
}

export interface PhotoUploadResult {
    url: string;
    publicId: string;
}

export interface CreateProductData {
    title: string;
    description: string;
    price: number;
    condition: 'NEW' | 'USED' | 'REFURBISHED';
    warrantyMonths?: number | null;
    stock: number;
    location: string;
    categoryId: string;
    photos: PhotoData[];
    isVIP: boolean;
}

export interface UserData {
    id: string;
    name: string;
    email: string;
    phone: string;
    location: string;
    role: 'USER' | 'ADMIN' | 'MODERATOR';
    isVIP: boolean;
    vipExpiry?: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductData {
    id: string;
    title: string;
    description: string;
    status: 'PENDING' | 'VALIDATED' | 'REJECTED' | 'DELETED';
    publishedAt?: Date;
    ownerId: string;
    owner: UserData;
    photos: PhotoData[];
    views: number;
    isVip: boolean;
    createdAt: Date;
    updatedAt: Date;
}