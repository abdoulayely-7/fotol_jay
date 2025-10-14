import type { IUserService } from "./IUserService.js";
import type { IUserRepository } from "../repositories/IUserRepository.js";
import type { RegisterUserInput, LoginUserInput } from "../schemas/user.schema.js";
import { TokenUtils, ErreurMessages } from "../shared/index.js";
import bcrypt from "bcrypt";

export class UserService implements IUserService {
    constructor(private repo: IUserRepository) {}

    async registerUser(data: RegisterUserInput) {
        // Vérifier si l'utilisateur existe déjà
        const existingUserByEmail = await this.repo.findUserByEmail(data.email);
        if (existingUserByEmail) {
            throw new Error(ErreurMessages.emailAlreadyExists);
        }

        const existingUserByPhone = await this.repo.findUserByPhone(data.phone);
        if (existingUserByPhone) {
            throw new Error(ErreurMessages.phoneAlreadyExists);
        }

        return this.repo.createUser(data);
    }

    async loginUser(data: LoginUserInput) {
        // Trouver l'utilisateur par email
        const user = await this.repo.findUserByEmail(data.email);
        if (!user) {
            throw new Error(ErreurMessages.invalidCredentials);
        }

        // Vérifier le mot de passe
        const isPasswordValid = await bcrypt.compare(data.password, user.password);
        if (!isPasswordValid) {
            throw new Error(ErreurMessages.invalidCredentials);
        }

        // Générer les tokens
        const accessToken = TokenUtils.generateAccessToken({ id: user.id, email: user.email });
        const refreshToken = TokenUtils.generateRefreshToken({ id: user.id, email: user.email });

        return {
            user,
            accessToken,
            refreshToken,
        };
    }

    async getUserById(id: string) {
        return this.repo.findUserById(id);
    }
}