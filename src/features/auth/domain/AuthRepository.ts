import { AuthUser, LoginInput } from "./AuthTypes";

export interface AuthRepository {
    login(input: LoginInput): Promise<AuthUser>
}