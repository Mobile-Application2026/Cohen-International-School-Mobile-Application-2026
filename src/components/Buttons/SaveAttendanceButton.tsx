import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY, RADIUS } from "../../theme";

interface SaveAttendanceButtonProps {
  onPress: () => void;
  title?: string;
  markedCount?: number;
  totalCount?: number;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

const SaveAttendanceButton: React.FC<SaveAttendanceButtonProps> = ({
  onPress,
  title = "Save attendance register",
  markedCount,
  totalCount,
  style,
  textStyle,
  disabled = false,
}) => {
  const displayTitle =
    markedCount !== undefined && totalCount !== undefined
      ? `${title} (${markedCount}/${totalCount})`
      : title;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        disabled && styles.buttonDisabled,
        style,
      ]}
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={displayTitle}
    >
      <Ionicons
        name="clipboard-outline"
        size={17}
        color={COLORS.dark}
        style={styles.icon}
      />
      <Text style={[styles.text, textStyle]}>{displayTitle}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 44,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.md,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 3,
  },
  buttonDisabled: {
    backgroundColor: "#E2E8F0",
    opacity: 0.7,
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
});

export default SaveAttendanceButton;

