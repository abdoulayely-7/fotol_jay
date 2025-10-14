import type { IUserRepository } from "./IUserRepository.js";
import type { RegisterUserInput } from "../schemas/user.schema.js";
import prisma from "../prisma/client.js";
import bcrypt from "bcrypt";

export class UserRepository implements IUserRepository {
    async createUser(data: RegisterUserInput) {
        const hashedPassword = await bcrypt.hash(data.password, 10);

        return prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                phone: data.phone,
                location: data.location,
                role: data.role,
                password: hashedPassword,
            },
        });
    }

    async findUserByEmail(email: string) {
        return prisma.user.findUnique({
            where: { email },
        });
    }

    async findUserByPhone(phone: string) {
        return prisma.user.findFirst({
            where: { phone },
        });
    }

    async findUserById(id: string) {
        return prisma.user.findUnique({
            where: { id },
        });
    }
}