// app/profile/[id].tsx
import { ProfileRepositoryImpl } from "@/features/profile/data/ProfileRepositoryImpl";
import { GetProfileById } from "@/features/profile/domain/GetProfileById";
import { Profile } from "@/features/profile/domain/Profile";
import { ProfileDetails } from "@/features/profile/presentation/ProfileDetails";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function ProfileScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams<{ id: string }>();
    const [profile, setProfile] = useState<Profile | null>(null);

    useEffect(() => {
        const useCase = new GetProfileById(new ProfileRepositoryImpl());
        useCase.execute(String(id)).then(setProfile);
    }, [id]);

    if (!profile) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text>Loading...</Text>
            </View>
        );
    }

    return <ProfileDetails profile={profile} onBack={() => router.back()} />;
}