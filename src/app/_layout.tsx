import { Stack } from "expo-router";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { initializeDatabase } from "../../database/init";
import { AuthProvider } from "../auth/AuthProvider";

export default function RootLayout() {
  useEffect(() => {
    async function setup() {
      await initializeDatabase();
      //await initializeRSA();
    }

    setup();
  }, []);

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="login" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
