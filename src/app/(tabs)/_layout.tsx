/**
 * Tab Navigation Layout
 * Bottom tab bar with 5 tabs: Calendar, Calculator, Date Tool, Unit Converter, Settings
 */
import { useTheme } from "@/src/lib/ThemeProvider";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";

type TabIconProps = {
  name: keyof typeof Ionicons.glyphMap;
  color: string;
  size: number;
};

function TabIcon({ name, color, size }: TabIconProps) {
  return <Ionicons name={name} size={size} color={color} />;
}

export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.colors.tabBarBackground,
            borderTopColor: theme.colors.tabBarBorder,
            borderTopWidth: 1,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            paddingTop: theme.spacing[2],
            paddingBottom: theme.spacing[2],
            height: 90,
          },
          tabBarActiveTintColor: theme.colors.tabActive,
          tabBarInactiveTintColor: theme.colors.tabInactive,
          tabBarLabelStyle: {
            fontFamily: theme.fonts.medium,
            fontSize: theme.fontSizes.xs,
            marginTop: theme.spacing[0.5],
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "হোম",
            tabBarIcon: ({ color, size }) => (
              <TabIcon name="home" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="calendar"
          options={{
            title: "ক্যালেন্ডার",
            tabBarIcon: ({ color, size }) => (
              <TabIcon name="calendar-outline" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="date-tool"
          options={{
            title: "তারিখ গণক",
            tabBarIcon: ({ color, size }) => (
              <TabIcon name="calendar" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="calculator"
          options={{
            title: "ক্যালকুলেটর",
            tabBarIcon: ({ color, size }) => (
              <TabIcon name="calculator" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="unit-converter"
          options={{
            title: "ইউনিট",
            tabBarIcon: ({ color, size }) => (
              <TabIcon name="swap-horizontal" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
