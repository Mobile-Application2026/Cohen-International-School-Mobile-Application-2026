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

interface NewPlanButtonProps {
  onPress: () => void;
  title?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  iconSize?: number;
}

const NewPlanButton: React.FC<NewPlanButtonProps> = ({
  onPress,
  title = "New plan",
  style,
  textStyle,
  iconSize = 16,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <Ionicons name="add" size={iconSize} color={COLORS.dark} />
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    right: 14,
    bottom: 16,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: RADIUS.round,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.16,
    shadowRadius: 4,
    zIndex: 99,
  },
  text: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12,
    color: COLORS.dark,
  },
});

export default NewPlanButton;

