import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS } from "../../theme";

interface TeacherScheduleCardProps {
  dayName?: string;
  onFullTimetablePress?: () => void;
}

const TeacherScheduleCard: React.FC<TeacherScheduleCardProps> = ({
  dayName = "Wednesday",
  onFullTimetablePress,
}) => {
  return (
    <View style={styles.container}>
      {/* SECTION HEADER ROW */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionHeading}>
          Today's schedule · {dayName}
        </Text>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onFullTimetablePress}
        >
          <Text style={styles.fullTimetableLink}>Full timetable</Text>
        </TouchableOpacity>
      </View>

      {/* SCHEDULE CARD (EMPTY STATE) */}
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <Ionicons name="calendar-outline" size={24} color={COLORS.textPrimary} />
        </View>

        <Text style={styles.titleText}>No periods assigned today</Text>

        <Text style={styles.descriptionText}>
          Timetable syncs once the Academic module publishes your classes.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    color: COLORS.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  fullTimetableLink: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.primary,
    textAlign: "right",
    lineHeight: 15,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 28,
    paddingHorizontal: 20,
    alignItems: "center",
    ...SHADOWS.card,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.round,
    backgroundColor: "#EEF3F8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  titleText: {
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    color: COLORS.textPrimary,
    textAlign: "center",
    marginBottom: 6,
  },
  descriptionText: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 18,
    maxWidth: 260,
  },
});

export default TeacherScheduleCard;
