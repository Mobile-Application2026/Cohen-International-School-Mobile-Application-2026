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

  // 1. EMPTY STATE CARD (Exact match to uploaded design)
  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 36,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    marginBottom: 12,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 15,
    color: "#0F172A",
    marginTop: 14,
    marginBottom: 6,
    textAlign: "center",
  },
  emptySubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 18,
    maxWidth: 260,
  },

  // 2. ACTIVE NOTICES (When available)
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
    marginTop: 4,
  },
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  refreshText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: COLORS.primaryDark,
  },
  noticeCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 12,
    marginBottom: 10,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
  },
  noticeHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  noticeTitle: {
    flex: 1,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: "#0F172A",
    marginRight: 8,
  },
  priorityBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.round,
  },
  priorityBadgeHigh: {
    backgroundColor: "#FEE2E2",
  },
  priorityBadgeNormal: {
    backgroundColor: "#EFF6FF",
  },
  priorityText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
  },
  priorityTextHigh: {
    color: "#DC2626",
  },
  priorityTextNormal: {
    color: "#2563EB",
  },
  noticeBody: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11.5,
    color: "#475569",
    lineHeight: 16,
    marginBottom: 8,
  },
  noticeFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    paddingTop: 8,
  },
  noticeDateWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  noticeDateText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10.5,
    color: "#64748B",
  },
  noticeSenderText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10.5,
    color: "#64748B",
  },
});

