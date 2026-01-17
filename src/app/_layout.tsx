/**
 * Root Layout - GonokApp
 * Handles font loading and Theme initialization
 */
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import { ThemeProvider } from "@/src/lib/ThemeProvider";

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Load all custom fonts
  const [fontsLoaded, fontError] = useFonts({
    // July fonts
    "July-Regular": require("@/src/assets/fonts/July-Regular.ttf"),
    "July-Bold": require("@/src/assets/fonts/July-Bold.ttf"),
    "July-Italic": require("@/src/assets/fonts/July-Italic.ttf"),
    "July-Bold-Italic": require("@/src/assets/fonts/July-Bold-Italic.ttf"),
    // Noto Sans Bengali fonts
    "NotoSansBengali-Regular": require("@/src/assets/fonts/NotoSansBengali-Regular.ttf"),
    "NotoSansBengali-Medium": require("@/src/assets/fonts/NotoSansBengali-Medium.ttf"),
    "NotoSansBengali-Bold": require("@/src/assets/fonts/NotoSansBengali-Bold.ttf"),
    // Anek Bangla fonts
    "AnekBangla-Regular": require("@/src/assets/fonts/AnekBangla-Regular.ttf"),
    "AnekBangla-Medium": require("@/src/assets/fonts/AnekBangla-Medium.ttf"),
    "AnekBangla-SemiBold": require("@/src/assets/fonts/AnekBangla-SemiBold.ttf"),
    "AnekBangla-Light": require("@/src/assets/fonts/AnekBangla-Light.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Don't render until fonts are loaded
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ThemeProvider>
  );
}
