/**
 * Privacy Policy Screen
 */
import { useRouter } from "expo-router";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StyleSheet, UnistylesRuntime } from "react-native-unistyles";

import { Header } from "@/src/components/common/Header";
import { ThemedText } from "@/src/components/common/ThemedText";

export default function PolicyScreen() {
  const theme = UnistylesRuntime.getTheme();
  const router = useRouter();

  return (
    <SafeAreaView
      style={[
        policyStyles.container,
        { backgroundColor: theme.colors.background },
      ]}
      edges={["left", "right", "bottom"]}
    >
      <Header
        title="গোপনীয়তা নীতি"
        showBack
        onBackPress={() => router.back()}
      />
      <ScrollView style={policyStyles.content}>
        <ThemedText size="lg" weight="bold" style={{ marginBottom: 16 }}>
          গোপনীয়তা নীতি
        </ThemedText>
        <ThemedText size="md" style={{ lineHeight: 24 }}>
          আমরা আপনার গোপনীয়তাকে সম্মান করি। এই অ্যাপ কোনো ব্যক্তিগত তথ্য সংগ্রহ
          করে না। সকল ডেটা আপনার ডিভাইসে স্থানীয়ভাবে সংরক্ষিত থাকে।
        </ThemedText>
      </ScrollView>
    </SafeAreaView>
  );
}

const policyStyles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing[4],
  },
}));
