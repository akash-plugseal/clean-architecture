// app/(auth)/login.tsx
import { AuthRepositoryImpl } from "@/features/auth/data/AuthRepositoryImpl";
import { LoginUseCase } from "@/features/auth/domain/LoginUseCase";
import { LoginForm } from "@/features/auth/presentation/LoginForm";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  const handleLogin = async (phone: string, password: string) => {
    const useCase = new LoginUseCase(new AuthRepositoryImpl());
    const user = await useCase.execute({ phone, password });

    router.replace("/(tabs)/home");
    console.log("Logged in user:", user);
  };

  return <LoginForm onLogin={handleLogin} />;
}