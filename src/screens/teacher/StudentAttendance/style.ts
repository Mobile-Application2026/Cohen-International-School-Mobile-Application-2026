import { StyleSheet } from "react-native";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../../theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 24,
  },

  // 1. TOP SELECTION ROW
  topRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 4,
  },
  topCol: {
    flex: 1,
  },
  fieldLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#64748B",
    marginBottom: 4,
  },
  asterisk: {
    color: COLORS.danger,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
  },
  dateInput: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    borderRadius: RADIUS.md,
    height: 38,
    paddingHorizontal: 10,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
  },
  sessionDropdownWrap: {
    marginBottom: 8,
  },

  // 2. STAT PILLS ROW
  statPillsRow: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 8,
  },
  statPill: {
    flex: 1,
    paddingVertical: 5,
    borderRadius: RADIUS.round,
    alignItems: "center",
    justifyContent: "center",
  },
  statPillTotal: {
    backgroundColor: "#F1F5F9",
  },
  statPillPresent: {
    backgroundColor: "#DCFCE7",
  },
  statPillAbsent: {
    backgroundColor: "#FEE2E2",
  },
  statPillLate: {
    backgroundColor: "#FEF3C7",
  },
  statPillExcused: {
    backgroundColor: "#DBEAFE",
  },
  statPillText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 10,
  },
  statPillTextTotal: {
    color: COLORS.dark,
  },
  statPillTextPresent: {
    color: "#15803D",
  },
  statPillTextAbsent: {
    color: "#DC2626",
  },
  statPillTextLate: {
    color: "#D97706",
  },
  statPillTextExcused: {
    color: "#2563EB",
  },

  // 3. QUICK ACTIONS ROW
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  attendancePercentText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12.5,
    color: "#15803D",
  },
  quickButtonsGroup: {
    flexDirection: "row",
    gap: 6,
  },
  markAllBtn: {
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.round,
  },
  markAllBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: "#15803D",
  },
  clearBtn: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.round,
  },
  clearBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: "#64748B",
  },

  // 4. SEARCH BAR
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 10,
    height: 36,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
    paddingVertical: 0,
  },
  clearSearchBtn: {
    padding: 3,
  },

  // 5. STUDENT CARDS
  cardsList: {
    gap: 8,
  },
  studentCard: {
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
  studentCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  rollBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  rollText: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 11.5,
    color: COLORS.dark,
  },
  studentName: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },

  // Status buttons row inside student card
  statusButtonsRow: {
    flexDirection: "row",
    gap: 6,
  },
  statusToggleBtn: {
    flex: 1,
    height: 30,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },
  // Unselected borders & text
  btnPresentUnselected: {
    borderColor: "#BBF7D0",
  },
  textPresentUnselected: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10.5,
    color: "#16A34A",
  },
  btnAbsentUnselected: {
    borderColor: "#FECACA",
  },
  textAbsentUnselected: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10.5,
    color: "#DC2626",
  },
  btnLateUnselected: {
    borderColor: "#FDE68A",
  },
  textLateUnselected: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10.5,
    color: "#D97706",
  },
  btnExcusedUnselected: {
    borderColor: "#BFDBFE",
  },
  textExcusedUnselected: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10.5,
    color: "#2563EB",
  },

  // Selected solid backgrounds & white text
  btnPresentSelected: {
    backgroundColor: "#16A34A",
    borderColor: "#16A34A",
  },
  btnAbsentSelected: {
    backgroundColor: "#DC2626",
    borderColor: "#DC2626",
  },
  btnLateSelected: {
    backgroundColor: "#D97706",
    borderColor: "#D97706",
  },
  btnExcusedSelected: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  textSelectedWhite: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 10.5,
    color: COLORS.white,
  },

  // 6. BOTTOM ACTION BAR
  bottomBar: {
    paddingHorizontal: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    backgroundColor: COLORS.white,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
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

