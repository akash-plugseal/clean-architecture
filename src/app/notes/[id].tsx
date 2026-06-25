import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function NoteDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 20 }}>Note ID: {id}</Text>
            <Text>Here you would load and display the note details.</Text>
        </View>
    );
}