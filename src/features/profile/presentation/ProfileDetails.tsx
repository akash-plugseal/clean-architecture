// src/features/profile/presentation/ProfileDetails.tsx
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Profile } from "../domain/Profile";

type Props = {
    profile: Profile;
    onBack: () => void;
};

export function ProfileDetails({ profile, onBack }: Props) {
    return (
        <View style={styles.container}>
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.role}>{profile.role}</Text>
            <Text style={styles.text}>{profile.email}</Text>
            <Text style={styles.bio}>{profile.bio}</Text>

            <Pressable onPress={onBack} style={styles.button}>
                <Text style={styles.buttonText}>Back</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, alignItems: "center", justifyContent: "center" },
    avatar: { width: 110, height: 110, borderRadius: 55, marginBottom: 16 },
    name: { fontSize: 24, fontWeight: "700" },
    role: { fontSize: 16, color: "#666", marginBottom: 10 },
    text: { fontSize: 16, marginTop: 4 },
    bio: { marginTop: 14, textAlign: "center" },
    button: { marginTop: 24, backgroundColor: "#111827", padding: 12, borderRadius: 10 },
    buttonText: { color: "#fff" },
});