import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  ViewStyle,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../theme";

export interface DropdownItem {
  label: string;
  value: string;
}

interface CustomDropdownProps {
  label?: string;
  required?: boolean;
  placeholder?: string;
  value?: string | null;
  options: DropdownItem[];
  onSelect: (item: DropdownItem) => void;
  error?: string;
  containerStyle?: ViewStyle;
  style?: ViewStyle;
  disabled?: boolean;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  required = false,
  placeholder = "Select",
  value,
  options,
  onSelect,
  error,
  containerStyle,
  style,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedItem = options.find((item) => item.value === value);

  const handleSelect = (item: DropdownItem) => {
    onSelect(item);
    setIsOpen(false);
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text style={styles.label} numberOfLines={1}>
          {label}
          {required ? <Text style={styles.requiredAsterisk}> *</Text> : null}
        </Text>
      ) : null}

      <TouchableOpacity
        style={[
          styles.field,
          isOpen && styles.fieldOpen,
          error ? styles.fieldError : null,
          disabled && styles.fieldDisabled,
          style,
        ]}
        activeOpacity={0.75}
        onPress={() => !disabled && setIsOpen(true)}
      >
        <Text
          style={[
            styles.valueText,
            !selectedItem && styles.placeholderText,
          ]}
          numberOfLines={1}
        >
          {selectedItem ? selectedItem.label : placeholder}
        </Text>

        <Ionicons
          name={isOpen ? "chevron-up" : "chevron-down"}
          size={14}
          color={COLORS.dark}
        />
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {/* DROPDOWN MODAL */}
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback>
              <View style={styles.modalContent}>
                {label ? (
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>{label}</Text>
                    <TouchableOpacity
                      onPress={() => setIsOpen(false)}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    >
                      <Ionicons
                        name="close"
                        size={18}
                        color={COLORS.textSecondary}
                      />
                    </TouchableOpacity>
                  </View>
                ) : null}

                <FlatList
                  data={options}
                  keyExtractor={(item) => item.value}
                  showsVerticalScrollIndicator={true}
                  keyboardShouldPersistTaps="handled"
                  style={styles.optionsList}
                  renderItem={({ item }) => {
                    const isSelected = item.value === value;
                    return (
                      <TouchableOpacity
                        style={[
                          styles.optionItem,
                          isSelected && styles.optionItemSelected,
                        ]}
                        activeOpacity={0.7}
                        onPress={() => handleSelect(item)}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            isSelected && styles.optionTextSelected,
                          ]}
                          numberOfLines={1}
                        >
                          {item.label}
                        </Text>
                        {isSelected && (
                          <Ionicons
                            name="checkmark"
                            size={14}
                            color={COLORS.white}
                          />
                        )}
                      </TouchableOpacity>
                    );
                  }}
                  ItemSeparatorComponent={() => (
                    <View style={styles.optionSeparator} />
                  )}
                />
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 4,
  },
  label: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: COLORS.dark,
    marginBottom: 4,
  },
  requiredAsterisk: {
    color: COLORS.danger,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    borderRadius: RADIUS.md,
    height: 38,
    paddingHorizontal: 10,
  },
  fieldOpen: {
    borderColor: COLORS.dark,
  },
  fieldError: {
    borderColor: COLORS.danger,
  },
  fieldDisabled: {
    backgroundColor: COLORS.backgroundLight,
    opacity: 0.7,
  },
  valueText: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
    marginRight: 4,
  },
  placeholderText: {
    color: COLORS.textMuted,
  },
  errorText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: COLORS.danger,
    marginTop: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(11, 28, 44, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
  },
  modalContent: {
    width: "100%",
    maxWidth: 340,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    paddingVertical: 6,
    maxHeight: 340,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 4,
  },
  modalTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  optionsList: {
    paddingHorizontal: 4,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: RADIUS.sm,
  },
  optionItemSelected: {
    backgroundColor: "#1D4ED8",
  },
  optionText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
    flex: 1,
  },
  optionTextSelected: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    color: COLORS.white,
  },
  optionSeparator: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginHorizontal: 8,
  },
});

export default CustomDropdown;
