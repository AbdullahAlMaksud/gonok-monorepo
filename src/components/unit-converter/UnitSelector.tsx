/**
 * Unit Selector Dropdown Component
 */
import { useStyles } from "@/src/hooks/useStyles";
import { UnistylesTheme } from "@/src/lib/unistyles";
import { useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { ThemedText } from "../common/ThemedText";

interface UnitOption {
  id: string;
  name: string;
  symbol: string;
}

interface UnitSelectorProps {
  units: UnitOption[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function UnitSelector({
  units,
  selectedId,
  onSelect,
}: UnitSelectorProps) {
  const { styles, theme } = useStyles(stylesheet);
  const [modalVisible, setModalVisible] = useState(false);

  const selectedUnit = units.find((u) => u.id === selectedId);

  const handleSelect = (id: string) => {
    onSelect(id);
    setModalVisible(false);
  };

  return (
    <>
      <Pressable
        onPress={() => setModalVisible(true)}
        style={({ pressed }) =>
          [styles.selector, pressed && styles.pressed] as any
        }
      >
        <ThemedText weight="medium" size="sm" style={styles.selectorText}>
          {selectedUnit?.name || "Select"}
        </ThemedText>
        {/* <Ionicons
          name="chevron-down"
          size={16}
          color={theme.colors.textSecondary}
        /> */}
      </Pressable>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <ThemedText weight="bold" size="md" style={styles.modalTitle}>
              Unit নির্বাচন করুন
            </ThemedText>
            <FlatList
              data={units}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => handleSelect(item.id)}
                  style={
                    [
                      styles.optionItem,
                      item.id === selectedId && styles.selectedOption,
                    ] as any
                  }
                >
                  <ThemedText
                    weight={item.id === selectedId ? "bold" : "medium"}
                    size="md"
                    style={
                      item.id === selectedId
                        ? styles.selectedOptionText
                        : styles.optionText
                    }
                  >
                    {item.name}
                  </ThemedText>
                  <ThemedText size="sm" style={styles.symbolText}>
                    {item.symbol}
                  </ThemedText>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const stylesheet = (theme: UnistylesTheme) => ({
  selector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.full,
    paddingHorizontal: theme.spacing[3],
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing[1],
  } as ViewStyle,
  pressed: {
    opacity: 0.8,
  } as ViewStyle,
  selectorText: {
    color: theme.colors.white,
  } as TextStyle,
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing[6],
  } as ViewStyle,
  modalContent: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.xl,
    padding: theme.spacing[4],
    maxHeight: "70%",
    width: "100%",
  } as ViewStyle,
  modalTitle: {
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing[3],
    textAlign: "center",
  } as TextStyle,
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[3],
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing[1],
  } as ViewStyle,
  selectedOption: {
    backgroundColor: "#E8F5E9",
  } as ViewStyle,
  optionText: {
    color: theme.colors.textPrimary,
  } as TextStyle,
  selectedOptionText: {
    color: theme.colors.primary,
  } as TextStyle,
  symbolText: {
    color: theme.colors.textSecondary,
  } as TextStyle,
});
