import { AuthRepository } from "./AuthRepository";
import { LoginInput } from "./AuthTypes";

export class LoginUseCase {
    constructor(private repo: AuthRepository) { };

    execute(input: LoginInput) {
        return this.repo.login(input);
    }
}