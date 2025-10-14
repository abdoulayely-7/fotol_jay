import type { User } from "@prisma/client";
import type { RegisterUserInput } from "../schemas/user.schema.js";

export interface IUserRepository {
    createUser(data: RegisterUserInput): Promise<User>;
    findUserByEmail(email: string): Promise<User | null>;
    findUserByPhone(phone: string): Promise<User | null>;
    findUserById(id: string): Promise<User | null>;
}