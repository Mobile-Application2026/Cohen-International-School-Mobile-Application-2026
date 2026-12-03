import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS, SHADOWS } from "../../theme";

interface TeacherAttendanceCardProps {
  statusText?: string;
  punchInTime?: string;
  workingElapsed?: string;
  shiftTarget?: string;
  method?: string;
  progressPercent?: number;
}

const TeacherAttendanceCard: React.FC<TeacherAttendanceCardProps> = ({
  statusText = "Checked in",
  punchInTime = "08:00 AM",
  workingElapsed = "0h  00m",
  shiftTarget = "7h 30m",
  method = "Biometric terminal",
  progressPercent = 84,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionHeading}>Staff attendance status</Text>

      <View style={styles.card}>
        {/* HEADER ROW */}
        <View style={styles.headerRow}>
          <View style={styles.todayLeft}>
            <Ionicons name="finger-print" size={20} color={COLORS.success} />
            <Text style={styles.todayText}>Today</Text>
          </View>

          <View style={styles.statusBadge}>
            <Text style={styles.statusBadgeText}>{statusText}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* PUNCH-IN TIME */}
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Punch-in time</Text>
          <Text style={styles.infoValue}>{punchInTime}</Text>
        </View>

        <View style={styles.divider} />

        {/* WORKING ELAPSED */}
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Working elapsed</Text>
          <Text style={styles.infoValue}>{workingElapsed}</Text>
        </View>

        <View style={styles.divider} />

        {/* SHIFT TARGET */}
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Shift target</Text>
          <Text style={styles.infoValue}>{shiftTarget}</Text>
        </View>

        <View style={styles.divider} />

        {/* METHOD & PROGRESS TEXT */}
        <View style={styles.infoRow}>
          <Text style={styles.methodLabel}>Method: {method}</Text>
          <Text style={styles.progressPercentText}>{progressPercent}% of shift</Text>
        </View>

        {/* PROGRESS BAR */}
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${Math.min(Math.max(progressPercent, 0), 100)}%` },
            ]}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
  },
  sectionHeading: {
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    ...SHADOWS.card,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  todayLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  todayText: {
    fontSize: 15,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    color: COLORS.textPrimary,
    marginLeft: 8,
  },
  statusBadge: {
    backgroundColor: "#DCFCE7",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: RADIUS.round,
  },
  statusBadgeText: {
    fontSize: 11,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: "#15803D",
  },
  divider: {
    height: 1,
    backgroundColor: "#F1F5F9",
    marginVertical: 11,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 13,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    color: COLORS.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    color: COLORS.textPrimary,
  },
  methodLabel: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    color: COLORS.textSecondary,
  },
  progressPercentText: {
    fontSize: 12,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.success,
  },
  progressTrack: {
    height: 5,
    backgroundColor: "#E2E8F0",
    borderRadius: RADIUS.sm,
    marginTop: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.success,
    borderRadius: RADIUS.sm,
  },
});

export default TeacherAttendanceCard;
