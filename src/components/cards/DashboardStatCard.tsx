import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ViewStyle,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "../../theme/colors";
import { TYPOGRAPHY } from "../../theme/typography";
import { RADIUS } from "../../theme/radius";
import { SPACING } from "../../theme/spacing";
import { SHADOWS } from "../../theme/shadows";

export type IconName = keyof typeof Ionicons.glyphMap;

export interface DashboardStatCardProps {
  title: string;
  value: string | number;
  icon: IconName;
  iconColor?: string;
  iconBg?: string;
  unit?: string;
  subtitle?: string;
  iconPosition?: "top-left" | "top-right";
  style?: ViewStyle;
  onPress?: () => void;
}

const DashboardStatCard: React.FC<DashboardStatCardProps> = ({
  title,
  value,
  icon,
  iconColor = COLORS.primary,
  iconBg,
  unit,
  subtitle,
  iconPosition = subtitle || unit ? "top-right" : "top-left",
  style,
  onPress,
}) => {
  const isTopRight = iconPosition === "top-right" || !!subtitle || !!unit;
  const CardContainer: React.ElementType = onPress ? TouchableOpacity : View;
  const containerProps = onPress ? { activeOpacity: 0.75, onPress } : {};

  return (
    <CardContainer
      {...containerProps}
      style={[styles.card, isTopRight && styles.cardTopRight, style]}
    >
      {isTopRight ? (
        // =======================================================
        // DETAILED / TEACHER LAYOUT (Top-Right Icon + Unit + Subtitle)
        // =======================================================
        <View style={styles.topRightContent}>
          {/* TOP ROW: TITLE & ICON */}
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {title}
            </Text>

            <View
              style={[
                styles.iconContainerTopRight,
                { backgroundColor: iconBg || `${iconColor}15` },
              ]}
            >
              <Ionicons name={icon} size={16} color={iconColor} />
            </View>
          </View>

          {/* VALUE + UNIT */}
          <View style={styles.valueRow}>
            <Text
              style={styles.teacherValue}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {value}
            </Text>
            {unit ? <Text style={styles.unitText}>{unit}</Text> : null}
          </View>

          {/* SUBTITLE */}
          {subtitle ? (
            <Text style={styles.subtitleText} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      ) : (
        // =======================================================
        // CLASSIC / ADMIN / PARENT LAYOUT (Top-Left Icon + Value + Title)
        // =======================================================
        <>
          {/* Icon */}
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: iconBg || `${iconColor}15` },
            ]}
          >
            <Ionicons name={icon} size={16} color={iconColor} />
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text
              style={styles.value}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.75}
            >
              {value}
            </Text>

            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>
          </View>
        </>
      )}
    </CardContainer>
  );
};


const styles = StyleSheet.create({
  card: {
    width: "48%",
    minHeight: 76,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 8,
    paddingHorizontal: 10,
    justifyContent: "center",
    ...SHADOWS.card,
  },

  cardTopRight: {
    width: "48.5%",
    minHeight: 80,
    paddingVertical: 9,
    paddingHorizontal: 10,
    justifyContent: "space-between",
  },

  // Classic Layout
  iconContainer: {
    width: 30,
    height: 30,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },

  content: {
    minWidth: 0,
    justifyContent: "center",
  },

  value: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 17,
    color: COLORS.textPrimary,
    marginBottom: 1,
  },

  title: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  // Teacher / Top-Right Layout
  topRightContent: {
    flex: 1,
    justifyContent: "space-between",
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 3,
  },

  headerTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: COLORS.textSecondary,
    flex: 1,
    marginRight: 4,
  },

  iconContainerTopRight: {
    width: 26,
    height: 26,
    borderRadius: RADIUS.sm + 2,
    alignItems: "center",
    justifyContent: "center",
  },

  valueRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 1,
  },

  teacherValue: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 19,
    color: COLORS.textPrimary,
    marginRight: 3,
  },

  unitText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  subtitleText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 1,
  },
});

export default DashboardStatCard;
