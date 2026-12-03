import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TYPOGRAPHY, RADIUS } from "../../theme";

interface AddPlanButtonProps {
  onPress: () => void;
  title?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  iconSize?: number;
}

const AddPlanButton: React.FC<AddPlanButtonProps> = ({
  onPress,
  title = "Add plan",
  style,
  textStyle,
  iconSize = 13,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, style]}
      activeOpacity={0.8}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <Ionicons name="add" size={iconSize} color="#854D0E" />
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    backgroundColor: "#FEF9C3",
    borderWidth: 1,
    borderColor: "#FDE047",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.round,
  },
  text: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: "#854D0E",
  },
});

export default AddPlanButton;

