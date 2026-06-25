// app/notes/create.tsx
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

export default function CreateNoteScreen() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    return (
        <View style={{ padding: 20 }}>
            <Text>Title</Text>
            <TextInput value={title} onChangeText={setTitle} />

            <Text>Body</Text>
            <TextInput value={body} onChangeText={setBody} multiline />

            <Pressable onPress={() => console.log({ title, body })}>
                <Text>Save</Text>
            </Pressable>
        </View>
    );
}