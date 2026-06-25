import { AuthRepository } from "../domain/AuthRepository";
import { AuthUser, LoginInput } from "../domain/AuthTypes";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export class AuthRepositoryImpl implements AuthRepository {
    // async login(input: LoginInput): Promise<AuthUser> {
    //     const res = await fetch("https://your-api.com/login", {
    //         method: "POST",
    //         headers: { "Content-Type": "application/json" },
    //         body: JSON.stringify(input),
    //     });

    //     if (!res.ok) {
    //         throw new Error("Invalid phone number or password");
    //     }

    //     return res.json();
    // }

    async login(input: LoginInput): Promise<AuthUser> {
        await delay(1500);

        if (input.phone === "9876543210" && input.password === "123456") {
            return {
                token: "mock-token-abc123",
                userId: "1",
                name: "Akash",
            };
        }

        throw new Error("Invalid phone number or password");
    }

}