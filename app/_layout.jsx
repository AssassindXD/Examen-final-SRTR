import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "inicio" }} />
      <Stack.Screen name="(tabs)" options={{ title: "Acerca de" }} />
      <Stack.Screen name="[id]" options={{ title: "[id]" }} />

      <Stack.Screen name="detalles" options={{ title: "detalles" }} />
    </Stack>
  );
}
