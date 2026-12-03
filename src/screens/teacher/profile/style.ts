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

  // 1. TOP AVATAR PROFILE CARD
  profileHeaderCard: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  topColorBar: {
    height: 4,
    backgroundColor: COLORS.primary,
  },
  profileMainInfo: {
    alignItems: "center",
    paddingTop: 16,
    paddingHorizontal: 12,
    paddingBottom: 14,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 10,
  },
  avatarCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.dark,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitials: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 22,
    color: COLORS.primary,
  },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#10B981",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  profileName: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 16,
    color: COLORS.dark,
    marginBottom: 2,
  },
  profileSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11.5,
    color: "#64748B",
    marginBottom: 8,
  },
  badgesRow: {
    flexDirection: "row",
    gap: 6,
  },
  roleBadge: {
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
  },
  roleBadgeText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10.5,
    color: "#059669",
  },
  statusBadge: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
  },
  statusBadgeText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10.5,
    color: "#334155",
  },

  // 3-Column Stats Row
  statsRow: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    backgroundColor: "#FAFBFD",
  },
  statCol: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  statColBorder: {
    borderRightWidth: 1,
    borderRightColor: "#F1F5F9",
  },
  statIcon: {
    marginBottom: 3,
  },
  statLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
    marginBottom: 2,
  },
  statValue: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 11,
    color: COLORS.dark,
    textAlign: "center",
  },

  // 2. SECTIONS
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
    marginBottom: 6,
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 12,
    marginBottom: 4,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  infoRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },
  infoLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11.5,
    color: "#64748B",
  },
  infoValueWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flex: 1,
    justifyContent: "flex-end",
  },
  infoValue: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: COLORS.dark,
    textAlign: "right",
  },
  infoValuePending: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontStyle: "italic",
    color: "#94A3B8",
  },
  infoValueGreen: {
    color: "#16A34A",
  },
  sectionFootnote: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#94A3B8",
    marginBottom: 10,
    marginTop: 2,
  },

  // 3. CURRICULAR ALLOCATIONS CARD
  allocationsCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 12,
    marginBottom: 12,
  },
  allocationsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  allocationsTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12,
    color: COLORS.dark,
  },
  allocationsDesc: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10.5,
    color: "#64748B",
    marginBottom: 8,
    lineHeight: 15,
  },
  allocationBadges: {
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
  },
  allocPill: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.round,
  },
  allocPillText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 10,
    color: "#475569",
  },

  // 4. BOTTOM ACTION BUTTONS
  bottomActionsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },
  refreshBtn: {
    flex: 1,
    height: 40,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  refreshBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: COLORS.dark,
  },
  editProfileBtn: {
    flex: 1.5,
    height: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.dark,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  editProfileBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12,
    color: COLORS.white,
  },

  // 5. EDIT PROFILE SCREEN SPECIFICS
  editHeader: {
    alignItems: "center",
    marginVertical: 14,
  },
  editAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.dark,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  editAvatarText: {
    fontFamily: TYPOGRAPHY.fontFamily.headingBold,
    fontSize: 20,
    color: COLORS.primary,
  },
  editTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 15,
    color: COLORS.dark,
    marginBottom: 2,
  },
  editSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: "#64748B",
  },

  // Form Section Grouping
  editSectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
    marginTop: 8,
  },
  editSectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12.5,
    color: COLORS.dark,
  },
  editFormCard: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 12,
    marginBottom: 10,
  },
  formGroup: {
    marginBottom: 10,
  },
  formGroupRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  formCol: {
    flex: 1,
  },
  formLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11.5,
    color: "#64748B",
    marginBottom: 4,
  },
  formInput: {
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
  formInputDisabled: {
    backgroundColor: "#F8FAFC",
    color: "#64748B",
  },
  formTextArea: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    borderRadius: RADIUS.md,
    height: 64,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
  },
  saveChangesBtn: {
    backgroundColor: COLORS.primary,
    height: 42,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 8,
  },
  saveChangesText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  cancelTextBtn: {
    alignItems: "center",
    paddingVertical: 8,
  },
  cancelText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12.5,
    color: "#64748B",
  },
});
