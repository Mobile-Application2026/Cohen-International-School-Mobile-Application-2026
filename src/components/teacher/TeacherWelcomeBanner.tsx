import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY, RADIUS, SPACING } from "../../theme";

interface TeacherWelcomeBannerProps {
  teacherName?: string;
  designation?: string;
  description?: string;
  isCheckedIn?: boolean;
  onCheckedInPress?: () => void;
  onMarkAttendancePress?: () => void;
}

const TeacherWelcomeBanner: React.FC<TeacherWelcomeBannerProps> = ({
  teacherName = "Saswat",
  designation = "Senior Faculty · Science",
  description = "Class Teacher. Manage classes, staff attendance, lesson plans and gradebooks.",
  isCheckedIn = true,
  onCheckedInPress,
  onMarkAttendancePress,
}) => {
  return (
    <View style={styles.bannerContainer}>
      {/* BACKGROUND DECORATIVE GLOW */}
      <View style={styles.glowCircle} />

      {/* DESIGNATION PILL */}
      <View style={styles.pillBadge}>
        <Text style={styles.pillText}>{designation}</Text>
      </View>

      {/* WELCOME HEADING */}
      <Text style={styles.welcomeTitle}>Welcome back, {teacherName}</Text>

      {/* DESCRIPTION */}
      <Text style={styles.descriptionText}>{description}</Text>

      {/* ACTION BUTTONS */}
      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.checkedInBtn}
          activeOpacity={0.8}
          onPress={onCheckedInPress}
        >
          <Ionicons
            name="finger-print"
            size={18}
            color={COLORS.primaryLight}
          />
          <Text style={styles.checkedInBtnText}>
            {isCheckedIn ? "Checked in" : "Punch in"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.markAttendanceBtn}
          activeOpacity={0.8}
          onPress={onMarkAttendancePress}
        >
          <Ionicons
            name="checkbox-outline"
            size={18}
            color={COLORS.dark}
          />
          <Text style={styles.markAttendanceBtnText}>Mark attendance</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bannerContainer: {
    backgroundColor: "#0B1C2C",
    borderRadius: RADIUS.xl || 18,
    padding: SPACING.md + 2,
    marginBottom: SPACING.md,
    overflow: "hidden",
    position: "relative",
  },
  glowCircle: {
    position: "absolute",
    right: -30,
    top: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
  },
  pillBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(201, 162, 39, 0.16)",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: RADIUS.round,
    borderWidth: 1,
    borderColor: "rgba(201, 162, 39, 0.3)",
  },
  pillText: {
    color: COLORS.primaryLight,
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    letterSpacing: 0.3,
  },
  welcomeTitle: {
    fontSize: 21,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    color: COLORS.white,
    marginTop: 10,
    letterSpacing: 0.2,
  },
  descriptionText: {
    fontSize: 12.5,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    color: COLORS.textOnDarkSecondary,
    lineHeight: 18,
    marginTop: 5,
  },
  actionsRow: {
    flexDirection: "row",
    marginTop: 16,
    gap: 10,
  },
  checkedInBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#152C40",
    borderRadius: RADIUS.md || 10,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  checkedInBtnText: {
    color: COLORS.white,
    fontSize: 12.5,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    marginLeft: 7,
  },
  markAttendanceBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md || 10,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  markAttendanceBtnText: {
    color: COLORS.dark,
    fontSize: 12.5,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    marginLeft: 7,
  },
});

export default TeacherWelcomeBanner;

