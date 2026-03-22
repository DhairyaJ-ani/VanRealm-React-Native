import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" options={{ title: "Auth" }} />
          <Stack.Screen name="(drawer)" options={{ headerShown: false }} />
          <Stack.Screen name="identify" options={{ title: "Identify Plant" }} />
          <Stack.Screen name="plant" options={{ title: "Plant Detail" }} />
          <Stack.Screen name="tour" options={{ title: "Tour Detail" }} />
          <Stack.Screen name="upload" options={{ title: "Upload" }} />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}