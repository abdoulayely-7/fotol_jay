import type { User } from "@prisma/client";
import type { RegisterUserInput, LoginUserInput } from "../schemas/user.schema.js";

export interface IUserService {
    registerUser(data: RegisterUserInput): Promise<User>;
    loginUser(data: LoginUserInput): Promise<{ user: User; accessToken: string; refreshToken: string }>;
    getUserById(id: string): Promise<User | null>;
}