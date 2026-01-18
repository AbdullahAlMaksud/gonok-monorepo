import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { ThemedText } from "@/src/components/common/ThemedText";
import { useWeather } from "@/src/hooks/useWeather";
import { useTheme } from "@/src/lib/ThemeProvider";

export function WeatherCard() {
    const { theme } = useTheme();
    const styles = React.useMemo(() => createStyles(theme), [theme]);
    // Using refetch from the hook
    const { weather, isLoading, error, refetch } = useWeather();

    if (isLoading && !weather) {
        return (
            <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
                <ThemedText style={{ textAlign: 'center', opacity: 0.5 }}>আবহাওয়া লোড হচ্ছে...</ThemedText>
            </View>
        )
    }

    if (error || !weather) {
        // Show simple error state with retry
        return null;
    }

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.card }]}>
            <View style={styles.header}>
                {/* Empty left to center title or just align right */}
                <View style={{ flex: 1 }} />
                <Pressable
                    onPress={() => refetch()}
                    style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1, padding: 4 })}
                >
                    <MaterialCommunityIcons name="refresh" size={20} color={theme.colors.textMuted} />
                </Pressable>
            </View>

            <View style={styles.content}>
                {/* Main Info */}
                <View style={styles.mainInfo}>
                    <MaterialCommunityIcons
                        name={weather.icon as any}
                        size={48}
                        color={theme.colors.warning}
                    />
                    <View>
                        <ThemedText size="2xl" weight="bold" style={styles.tempText}>
                            {weather.temperature}°
                        </ThemedText>
                        <ThemedText size="sm" style={styles.descText}>
                            {weather.description}
                        </ThemedText>
                    </View>
                </View>

                {/* Divider */}
                <View style={styles.divider} />

                {/* Details */}
                <View style={styles.details}>
                    <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="water-percent" size={20} color={theme.colors.primary} />
                        <View>
                            <ThemedText size="xs" style={styles.detailLabel}>আর্দ্রতা</ThemedText>
                            <ThemedText weight="bold">{weather.humidity}%</ThemedText>
                        </View>
                    </View>
                    <View style={styles.detailItem}>
                        <MaterialCommunityIcons name="weather-windy" size={20} color={theme.colors.primary} />
                        <View>
                            <ThemedText size="xs" style={styles.detailLabel}>বাতাস</ThemedText>
                            <ThemedText weight="bold">{weather.windSpeed} কিমি/ঘ</ThemedText>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    );
}

const createStyles = (theme: any) => StyleSheet.create({
    container: {
        padding: theme.spacing[4],
        borderRadius: theme.radius.xl,
        marginBottom: theme.spacing[4],
        marginHorizontal: theme.spacing[4],
        ...theme.shadows.md,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginBottom: -10, // Pull up to save space
        zIndex: 10,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    mainInfo: {
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing[3],
    },
    tempText: {
        lineHeight: 36,
        color: theme.colors.textPrimary,
    },
    descText: {
        color: theme.colors.textMuted,
    },
    divider: {
        width: 1,
        height: 40,
        backgroundColor: theme.colors.border,
        marginHorizontal: theme.spacing[2],
    },
    details: {
        gap: theme.spacing[2],
    },
    detailItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: theme.spacing[2],
    },
    detailLabel: {
        color: theme.colors.textMuted,
        fontSize: 10,
    }
});
