import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

const notes = [
    { id: "1", title: "Buy milk" },
    { id: "2", title: "Study Clean Architecture" },
];

export default function HomeScreen() {
    const router = useRouter();

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 24, marginBottom: 16 }}>My Notes</Text>

            {notes.map((note) => (
                <Pressable
                    key={note.id}
                    onPress={() => router.push(`/notes/${note.id}`)}
                    style={{ paddingVertical: 12 }}
                >
                    <Text>{note.title}</Text>
                </Pressable>
            ))}

            <Pressable onPress={() => router.push("/notes/create")}>
                <Text>Create New Note</Text>
            </Pressable>
        </View>
    );
}