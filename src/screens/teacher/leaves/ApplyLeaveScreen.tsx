import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../../theme";

interface LeaveTypeOption {
  id: string;
  label: string;
  daysLeft: number;
}

const LEAVE_TYPES: LeaveTypeOption[] = [
  { id: "casual", label: "Casual", daysLeft: 11 },
  { id: "medical", label: "Medical", daysLeft: 10 },
  { id: "comp_off", label: "Comp-Off", daysLeft: 4 },
  { id: "academic", label: "Academic", daysLeft: 5 },
];

type DurationType = "full" | "half";
type HalfDaySession = "morning" | "afternoon";

const ApplyLeaveScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  // Form State
  const [selectedType, setSelectedType] = useState<string>("casual");
  const [duration, setDuration] = useState<DurationType>("full");
  const [halfSession, setHalfSession] = useState<HalfDaySession>("morning");
  const [startDate, setStartDate] = useState("18-11-2026");
  const [endDate, setEndDate] = useState("18-11-2026");
  const [reason, setReason] = useState("");

  // Get selected leave type info
  const currentTypeInfo = useMemo(() => {
    return LEAVE_TYPES.find((t) => t.id === selectedType) || LEAVE_TYPES[0];
  }, [selectedType]);

  // Calculate instructional days
  const instructionalDaysText = duration === "half" ? "0.5 days" : "1 day";

  // Form validity (at least 3 characters in reason)
  const isFormValid = reason.trim().length >= 3;

  const handleSubmit = () => {
    if (!isFormValid) {
      Alert.alert(
        "Validation",
        "Please provide a reason with at least 3 characters."
      );
      return;
    }

    Alert.alert(
      "Leave Request Submitted",
      `Your ${currentTypeInfo.label} leave request for ${instructionalDaysText} has been submitted for approval.`,
      [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoid}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* 1. LEAVE TYPE SELECTION (2x2 GRID) */}
          <Text style={styles.sectionLabel}>Leave type</Text>
          <View style={styles.leaveTypeGrid}>
            {LEAVE_TYPES.map((type) => {
              const isSelected = selectedType === type.id;
              return (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.leaveTypeCard,
                    isSelected && styles.leaveTypeCardActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setSelectedType(type.id)}
                >
                  <Text
                    style={[
                      styles.leaveTypeTitle,
                      isSelected && styles.leaveTypeTitleActive,
                    ]}
                  >
                    {type.label}
                  </Text>
                  <Text style={styles.leaveTypeLeftText}>
                    {type.daysLeft} left
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* 2. REQUEST DURATION (SEGMENTED TABS) */}
          <Text style={styles.sectionLabel}>Request duration</Text>
          <View style={styles.durationSegment}>
            <TouchableOpacity
              style={[
                styles.durationTab,
                duration === "full" && styles.durationTabActive,
              ]}
              onPress={() => setDuration("full")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.durationTabText,
                  duration === "full" && styles.durationTabTextActive,
                ]}
              >
                Full day
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.durationTab,
                duration === "half" && styles.durationTabActive,
              ]}
              onPress={() => setDuration("half")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.durationTabText,
                  duration === "half" && styles.durationTabTextActive,
                ]}
              >
                Half day (0.5 day)
              </Text>
            </TouchableOpacity>
          </View>

          {/* 3. CONDITIONAL HALF-DAY DUTY SESSION */}
          {duration === "half" && (
            <View style={styles.halfDaySection}>
              <Text style={styles.halfDayLabel}>Half-day duty session</Text>
              <View style={styles.halfDayOptionsRow}>
                <TouchableOpacity
                  style={[
                    styles.halfDayCard,
                    halfSession === "morning" && styles.halfDayCardActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setHalfSession("morning")}
                >
                  <Text
                    style={[
                      styles.halfDayTitle,
                      halfSession === "morning" && styles.halfDayTitleActive,
                    ]}
                  >
                    First half (Morning)
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.halfDayCard,
                    halfSession === "afternoon" && styles.halfDayCardActive,
                  ]}
                  activeOpacity={0.8}
                  onPress={() => setHalfSession("afternoon")}
                >
                  <Text
                    style={[
                      styles.halfDayTitle,
                      halfSession === "afternoon" && styles.halfDayTitleActive,
                    ]}
                  >
                    Second half (Afternoon)
                  </Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.halfDaySubtext}>
                Half-day leave must apply to a single calendar date.
              </Text>
            </View>
          )}

          {/* 4. START & END DATE ROW */}
          <View style={styles.twoColRow}>
            <View style={styles.dateCol}>
              <Text style={styles.fieldLabel}>Start date</Text>
              <TextInput
                value={startDate}
                onChangeText={setStartDate}
                placeholder="18-11-2026"
                placeholderTextColor="#94A3B8"
                style={styles.input}
              />
            </View>

            <View style={styles.dateCol}>
              <Text style={styles.fieldLabel}>End date</Text>
              <TextInput
                value={endDate}
                onChangeText={setEndDate}
                placeholder="18-11-2026"
                placeholderTextColor="#94A3B8"
                style={styles.input}
              />
            </View>
          </View>

          {/* 5. INSTRUCTIONAL DAYS BANNER */}
          <View style={styles.instructionalBanner}>
            <View style={styles.instructionalLeft}>
              <Ionicons name="time-outline" size={14} color="#0B1C2C" />
              <Text style={styles.instructionalText}>
                Instructional days:{" "}
                <Text style={styles.instructionalBold}>
                  {instructionalDaysText}
                </Text>
              </Text>
            </View>

            <Text style={styles.availableDaysText}>
              Available: {currentTypeInfo.daysLeft} days
            </Text>
          </View>

          {/* 6. REASON FOR LEAVE */}
          <View style={styles.reasonSection}>
            <Text style={styles.fieldLabel}>
              Reason for leave <Text style={styles.asterisk}>*</Text>
            </Text>
            <TextInput
              value={reason}
              onChangeText={(text) => setReason(text.slice(0, 500))}
              placeholder="Provide an authentic reason for Principal and Admin review..."
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={styles.textArea}
            />

            <View style={styles.reasonFooter}>
              <Text style={styles.minCharsText}>Minimum 3 characters</Text>
              <Text style={styles.charCountText}>{reason.length} / 500</Text>
            </View>
          </View>
        </ScrollView>

        {/* 7. BOTTOM ACTION BUTTONS BAR */}
        <View
          style={[
            styles.bottomBar,
            {
              paddingBottom: Math.max(insets.bottom, 12),
            },
          ]}
        >
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.submitBtn,
              isFormValid ? styles.submitBtnActive : styles.submitBtnDisabled,
            ]}
            onPress={handleSubmit}
            disabled={!isFormValid}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.submitBtnText,
                isFormValid && styles.submitBtnTextActive,
              ]}
            >
              Submit leave request
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    padding: 12,
    paddingBottom: 24,
  },

  sectionLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#64748B",
    marginBottom: 6,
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

  // Leave Type 2x2 Grid
  leaveTypeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },
  leaveTypeCard: {
    width: "48.5%",
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  leaveTypeCardActive: {
    backgroundColor: "#FEF9C3",
    borderColor: "#CA8A04",
  },
  leaveTypeTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12.5,
    color: COLORS.dark,
    marginBottom: 2,
  },
  leaveTypeTitleActive: {
    color: "#854D0E",
  },
  leaveTypeLeftText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10.5,
    color: "#64748B",
  },

  // Duration Segment
  durationSegment: {
    flexDirection: "row",
    backgroundColor: "#EEF2F6",
    borderRadius: RADIUS.md,
    padding: 2,
    marginBottom: 12,
  },
  durationTab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 7,
    borderRadius: RADIUS.sm + 2,
  },
  durationTabActive: {
    backgroundColor: COLORS.white,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  durationTabText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#64748B",
  },
  durationTabTextActive: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.dark,
  },

  // Conditional Half Day Section
  halfDaySection: {
    backgroundColor: "#F8FAFC",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  halfDayLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 12,
    color: COLORS.dark,
    marginBottom: 8,
  },
  halfDayOptionsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 6,
  },
  halfDayCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  halfDayCardActive: {
    backgroundColor: "#FEF9C3",
    borderColor: "#CA8A04",
  },
  halfDayTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 11,
    color: COLORS.dark,
    textAlign: "center",
  },
  halfDayTitleActive: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: "#854D0E",
  },
  halfDaySubtext: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
  },

  // Two Column Row
  twoColRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  dateCol: {
    flex: 1,
  },
  input: {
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

  // Instructional Banner
  instructionalBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#DBEAFE",
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
  instructionalLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  instructionalText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 11,
    color: COLORS.dark,
  },
  instructionalBold: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
  },
  availableDaysText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10.5,
    color: "#64748B",
  },

  // Reason Section
  reasonSection: {
    marginBottom: 12,
  },
  textArea: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    borderRadius: RADIUS.md,
    height: 84,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
  },
  reasonFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  minCharsText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
  },
  charCountText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: "#64748B",
  },

  // Bottom Buttons Bar
  bottomBar: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#F1F5F9",
    backgroundColor: COLORS.white,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cancelBtn: {
    flex: 1,
    height: 42,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: COLORS.dark,
  },
  submitBtn: {
    flex: 2,
    height: 42,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  submitBtnDisabled: {
    backgroundColor: "#E2E8F0",
  },
  submitBtnActive: {
    backgroundColor: COLORS.dark,
  },
  submitBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: "#94A3B8",
  },
  submitBtnTextActive: {
    color: COLORS.white,
  },
});

export default ApplyLeaveScreen;

