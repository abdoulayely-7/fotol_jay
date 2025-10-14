import { v2 as cloudinary } from "cloudinary";

export class CloudinaryService {
    constructor() {
        // Utiliser CLOUDINARY_URL si disponible, sinon les variables séparées
        if (process.env.CLOUDINARY_URL) {
            cloudinary.config({ cloudinary_url: process.env.CLOUDINARY_URL });
        }
    }

    async upload(image: string): Promise<{ url: string; publicId: string }> {
        const result = await cloudinary.uploader.upload(image, { folder: "fotol_jay" });
        return {
            url: result.secure_url,
            publicId: result.public_id
        };
    }
}
