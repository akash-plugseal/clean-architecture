import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="notes/[id]" options={{ title: "Note Details" }} />
      <Stack.Screen name="notes/create" options={{ title: "Create Note" }} />
    </Stack>
  )
}
