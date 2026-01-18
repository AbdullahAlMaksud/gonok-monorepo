/**
 * About Screen
 */
import { useRouter } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

import { Header } from "@/src/components/common/Header";
import { ThemedText } from "@/src/components/common/ThemedText";

export default function AboutScreen() {
  const theme = UnistylesRuntime.getTheme();
  const router = useRouter();

  return (
    <SafeAreaView
      style={[
        aboutStyles.container,
        { backgroundColor: theme.colors.background },
      ]}
      edges={["left", "right", "bottom"]}
    >
      <Header title="সম্পর্কে" showBack onBackPress={() => router.back()} />
      <View style={aboutStyles.content}>
        <ThemedText size="lg" weight="bold" style={{ marginBottom: 16 }}>
          গণক অ্যাপ
        </ThemedText>
        <ThemedText size="md">সংস্করণ: ১.০.০</ThemedText>
        <ThemedText
          size="sm"
          style={{ marginTop: 16, color: theme.colors.textSecondary }}
        >
          বাংলা ক্যালেন্ডার, ক্যালকুলেটর এবং ইউনিট রূপান্তরকারী।
        </ThemedText>
      </View>
    </SafeAreaView>
  );
}

const aboutStyles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing[4],
    alignItems: "center",
    justifyContent: "center",
  },
}));
