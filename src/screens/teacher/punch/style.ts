import { StyleSheet } from "react-native";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../../theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 40,
  },

  // 1. TOP TERMINAL CARD (DARK)
  terminalCard: {
    backgroundColor: COLORS.dark,
    borderRadius: RADIUS.lg,
    padding: 14,
    marginBottom: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  terminalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  terminalTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#94A3B8",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
    backgroundColor: "#1E293B",
    gap: 4,
  },
  statusBadgeActive: {
    backgroundColor: "rgba(16, 185, 129, 0.18)",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#94A3B8",
  },
  statusDotActive: {
    backgroundColor: "#10B981",
  },
  statusBadgeText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
    color: "#94A3B8",
  },
  statusBadgeTextActive: {
    color: "#34D399",
  },
  clockText: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 26,
    color: COLORS.white,
    letterSpacing: 0.5,
    marginVertical: 4,
  },
  punchButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    height: 42,
    borderRadius: RADIUS.md,
    gap: 6,
    marginTop: 8,
    marginBottom: 6,
  },
  punchButtonCheckIn: {
    backgroundColor: COLORS.primary,
  },
  punchButtonCheckOut: {
    backgroundColor: "#EF4444",
  },
  punchButtonText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  punchButtonTextWhite: {
    color: COLORS.white,
  },
  terminalSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#94A3B8",
    textAlign: "center",
  },

  // 2. SHIFT DETAILS CARD
  shiftCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 12,
    marginBottom: 10,
  },
  shiftGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  shiftCol: {
    flex: 1,
  },
  shiftLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#64748B",
    marginBottom: 2,
  },
  shiftValue: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 6,
    marginBottom: 5,
  },
  progressLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#64748B",
  },
  progressValue: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: "#16A34A",
  },
  progressTrack: {
    height: 5,
    backgroundColor: "#F1F5F9",
    borderRadius: RADIUS.round,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#16A34A",
    borderRadius: RADIUS.round,
  },

  // 3. STATUS PILLS ROW (Clean, responsive row without middle swipe/scrollbar)
  statusRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  statusCard: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  statusCardWifi: {
    backgroundColor: "#EFF6FF",
    borderColor: "#DBEAFE",
  },
  statusCardGeo: {
    backgroundColor: "#FAF5FF",
    borderColor: "#F3E8FF",
  },
  statusCardBio: {
    backgroundColor: "#ECFDF5",
    borderColor: "#D1FAE5",
  },
  statusCardIcon: {
    marginBottom: 4,
  },
  statusCardTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: COLORS.dark,
    marginBottom: 1,
  },
  statusCardSub: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 9.5,
    color: "#64748B",
  },

  // 4. HARDWARE DEVICE STATUS
  deviceCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 10,
    marginBottom: 10,
  },
  deviceHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  deviceIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12,
    color: COLORS.dark,
  },
  deviceSub: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10.5,
    color: "#64748B",
    marginTop: 1,
  },
  deviceRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  onlineBadge: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.round,
  },
  onlineBadgeText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 10,
    color: "#15803D",
  },
  deviceExpandedDetails: {
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
  },
  deviceDetailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  deviceDetailLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#64748B",
  },
  deviceDetailVal: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: COLORS.dark,
  },

  // 5. VENDOR FALLBACK POLICY BANNER
  fallbackCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFBEB",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FEF3C7",
    padding: 10,
    marginBottom: 12,
    gap: 8,
  },
  fallbackContent: {
    flex: 1,
  },
  fallbackTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12,
    color: "#92400E",
    marginBottom: 2,
  },
  fallbackDesc: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10.5,
    color: "#78350F",
    lineHeight: 15,
  },

  // 6. THIS MONTH METRICS
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  seeAllText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: COLORS.primaryDark,
  },

  monthMetricsRow: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 12,
  },
  monthMetricCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  monthMetricValue: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 14,
    color: COLORS.dark,
    marginBottom: 1,
  },
  monthMetricPresent: {
    color: "#16A34A",
  },
  monthMetricLate: {
    color: "#D97706",
  },
  monthMetricLeave: {
    color: "#2563EB",
  },
  monthMetricAbsent: {
    color: "#DC2626",
  },
  monthMetricLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 9.5,
    color: "#64748B",
  },

  // 7. RECENT PUNCHES CARD
  recentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 16,
  },
  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 9,
  },
  recentDivider: {
    height: 1,
    backgroundColor: "#F1F5F9",
  },
  dateCol: {
    width: 32,
    alignItems: "center",
    marginRight: 10,
  },
  recentDateNum: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  recentDayName: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
    color: "#64748B",
  },
  punchInfoCol: {
    flex: 1,
  },
  punchTimesText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11.5,
    color: COLORS.dark,
  },
  punchMetaText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
    marginTop: 1,
  },
  punchBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: RADIUS.round,
  },
  punchBadgePresent: {
    backgroundColor: "#DCFCE7",
  },
  punchBadgeLate: {
    backgroundColor: "#FEF3C7",
  },
  punchBadgeText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 10,
  },
  punchBadgeTextPresent: {
    color: "#15803D",
  },
  punchBadgeTextLate: {
    color: "#D97706",
  },
});

