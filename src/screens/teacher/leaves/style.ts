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

  // 1. QUOTAS HEADER
  quotasHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  quotasTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  sessionBadge: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
  },
  sessionBadgeText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
    color: "#475569",
  },
  quotasSubtext: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#64748B",
    marginBottom: 10,
  },

  // 2. 2x2 QUOTA CARDS
  quotasGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },
  quotaCard: {
    width: "48.5%",
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
  },
  quotaCategory: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 9.5,
    color: "#64748B",
    marginBottom: 1,
  },
  quotaTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12.5,
    color: COLORS.dark,
    marginBottom: 6,
  },
  quotaMiddleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  quotaNumberWrap: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
    flex: 1,
  },
  quotaNumber: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 17,
    color: COLORS.dark,
  },
  quotaTotalDays: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
  },
  quotaIconWrap: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  quotaFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  quotaUsedText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
  },
  quotaPercentText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
    color: "#64748B",
  },
  quotaProgressTrack: {
    height: 4,
    backgroundColor: "#F1F5F9",
    borderRadius: RADIUS.round,
    overflow: "hidden",
  },
  quotaProgressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.round,
  },

  // 3. APPLY BUTTON CONTAINER
  applyBtnContainer: {
    marginBottom: 14,
  },

  // 4. APPLICATIONS SECTION
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
    marginBottom: 8,
  },

  // Filter scroll without ugly slider
  filtersScroll: {
    marginBottom: 10,
  },
  filtersRow: {
    flexDirection: "row",
    gap: 6,
  },
  filterPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: RADIUS.round,
    paddingVertical: 5,
    paddingHorizontal: 10,
    gap: 5,
  },
  filterPillActive: {
    backgroundColor: COLORS.dark,
    borderColor: COLORS.dark,
  },
  filterPillText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: "#334155",
  },
  filterPillTextActive: {
    color: COLORS.white,
  },
  filterCountBadge: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: RADIUS.round,
  },
  filterCountBadgeActive: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
  filterCountText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 10,
    color: "#64748B",
  },
  filterCountTextActive: {
    color: COLORS.white,
  },

  // 5. APPLICATION CARDS
  applicationsList: {
    gap: 10,
  },
  appCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
  },
  appCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 3,
  },
  appCardTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  appBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2.5,
    borderRadius: RADIUS.round,
  },
  appBadgeApproved: {
    backgroundColor: "#DCFCE7",
  },
  appBadgePending: {
    backgroundColor: "#FEF3C7",
  },
  appBadgeRejected: {
    backgroundColor: "#FEE2E2",
  },
  appBadgeWithdrawn: {
    backgroundColor: "#F1F5F9",
  },
  appBadgeText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 10,
  },
  appBadgeTextApproved: {
    color: "#15803D",
  },
  appBadgeTextPending: {
    color: "#D97706",
  },
  appBadgeTextRejected: {
    color: "#DC2626",
  },
  appBadgeTextWithdrawn: {
    color: "#64748B",
  },
  appCardDates: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#64748B",
    marginBottom: 3,
  },
  appCardReason: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#475569",
  },
  withdrawBtn: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    borderRadius: RADIUS.round,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginTop: 8,
  },
  withdrawBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: COLORS.dark,
  },
  remarkBox: {
    backgroundColor: "#FEF2F2",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginTop: 8,
  },
  remarkText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10.5,
    color: "#DC2626",
    lineHeight: 14,
  },

  // Empty state
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
  },
  emptyStateText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#94A3B8",
    marginTop: 6,
  },
});

