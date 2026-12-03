import React, { useState } from "react";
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
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CustomDropdown, { DropdownItem } from "../../../components/common/CustomDropdown";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../../theme";

// Dropdown options
const CLASS_OPTIONS: DropdownItem[] = [
  { label: "Class Nursery", value: "Class Nursery" },
  { label: "Class LKG", value: "Class LKG" },
  { label: "Class UKG", value: "Class UKG" },
  { label: "Class 1", value: "Class 1" },
  { label: "Class 2", value: "Class 2" },
  { label: "Class 3", value: "Class 3" },
  { label: "Class 4", value: "Class 4" },
  { label: "Class 5", value: "Class 5" },
  { label: "Class 6", value: "Class 6" },
  { label: "Class 7", value: "Class 7" },
  { label: "Class 8", value: "Class 8" },
  { label: "Class 9", value: "Class 9" },
  { label: "Class 10", value: "Class 10" },
  { label: "Class 11", value: "Class 11" },
  { label: "Class 12", value: "Class 12" },
];

const SECTION_OPTIONS: DropdownItem[] = [
  { label: "Section A", value: "A" },
  { label: "Section B", value: "B" },
  { label: "Section C", value: "C" },
  { label: "Section D", value: "D" },
];

const SUBJECT_OPTIONS: DropdownItem[] = [
  { label: "Mathematics", value: "Mathematics" },
  { label: "Physics", value: "Physics" },
  { label: "Chemistry", value: "Chemistry" },
  { label: "Biology", value: "Biology" },
  { label: "English Literature", value: "English Literature" },
  { label: "Computer Science", value: "Computer Science" },
  { label: "Social Science", value: "Social Science" },
  { label: "Hindi / Odia", value: "Hindi / Odia" },
];

type PlanStatus = "Planned" | "Draft" | "Completed";

const NewLessonPlanScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  // Form State
  const [title, setTitle] = useState("");
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [scheduledDate, setScheduledDate] = useState("18-11-2026");
  const [duration, setDuration] = useState("45");
  const [status, setStatus] = useState<PlanStatus>("Planned");
  const [topic, setTopic] = useState("");
  const [objectives, setObjectives] = useState("");
  const [methodology, setMethodology] = useState("");
  const [materials, setMaterials] = useState("");
  const [reflection, setReflection] = useState("");

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!title.trim()) errs.title = "Lesson title is required";
    if (!selectedClass) errs.className = "Class is required";
    if (!selectedSection) errs.section = "Section is required";
    if (!selectedSubject) errs.subject = "Subject is required";
    if (!scheduledDate.trim()) errs.scheduledDate = "Date is required";
    if (!topic.trim()) errs.topic = "Topic / chapter is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleCreatePlan = () => {
    if (!validate()) {
      Alert.alert(
        "Required Fields",
        "Please fill in all required fields indicated with an asterisk (*)."
      );
      return;
    }

    Alert.alert(
      "Success",
      `Lesson plan "${title}" has been successfully created.`,
      [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const isFormValid =
    title.trim().length > 0 &&
    selectedClass !== null &&
    selectedSection !== null &&
    selectedSubject !== null &&
    topic.trim().length > 0;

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
          {/* 1. LESSON TITLE */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              Lesson title <Text style={styles.asterisk}>*</Text>
            </Text>
            <TextInput
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (errors.title) setErrors((prev) => ({ ...prev, title: "" }));
              }}
              placeholder="e.g. Fundamental Theorem of Arithmetic"
              placeholderTextColor="#94A3B8"
              style={[styles.input, errors.title ? styles.inputError : null]}
            />
            {errors.title ? (
              <Text style={styles.errorText}>{errors.title}</Text>
            ) : null}
          </View>

          {/* 2. THREE-COLUMN ROW: CLASS, SECTION, SUBJECT */}
          <View style={styles.threeColumnRow}>
            <View style={styles.col}>
              <CustomDropdown
                label="Class"
                required
                placeholder="Select"
                value={selectedClass}
                options={CLASS_OPTIONS}
                onSelect={(item) => {
                  setSelectedClass(item.value);
                  if (errors.className)
                    setErrors((prev) => ({ ...prev, className: "" }));
                }}
                error={errors.className}
              />
            </View>

            <View style={styles.col}>
              <CustomDropdown
                label="Section"
                required
                placeholder="Select"
                value={selectedSection}
                options={SECTION_OPTIONS}
                onSelect={(item) => {
                  setSelectedSection(item.value);
                  if (errors.section)
                    setErrors((prev) => ({ ...prev, section: "" }));
                }}
                error={errors.section}
              />
            </View>

            <View style={styles.col}>
              <CustomDropdown
                label="Subject"
                required
                placeholder="Select"
                value={selectedSubject}
                options={SUBJECT_OPTIONS}
                onSelect={(item) => {
                  setSelectedSubject(item.value);
                  if (errors.subject)
                    setErrors((prev) => ({ ...prev, subject: "" }));
                }}
                error={errors.subject}
              />
            </View>
          </View>

          {/* 3. TWO-COLUMN ROW: SCHEDULED DATE & DURATION */}
          <View style={styles.twoColumnRow}>
            <View style={styles.twoCol}>
              <Text style={styles.fieldLabel}>
                Scheduled date <Text style={styles.asterisk}>*</Text>
              </Text>
              <TextInput
                value={scheduledDate}
                onChangeText={(text) => {
                  setScheduledDate(text);
                  if (errors.scheduledDate)
                    setErrors((prev) => ({ ...prev, scheduledDate: "" }));
                }}
                placeholder="18-11-2026"
                placeholderTextColor="#94A3B8"
                style={[
                  styles.input,
                  errors.scheduledDate ? styles.inputError : null,
                ]}
              />
              {errors.scheduledDate ? (
                <Text style={styles.errorText}>{errors.scheduledDate}</Text>
              ) : null}
            </View>

            <View style={styles.twoCol}>
              <Text style={styles.fieldLabel}>Duration (min)</Text>
              <TextInput
                value={duration}
                onChangeText={setDuration}
                placeholder="45"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                style={styles.input}
              />
            </View>
          </View>

          {/* 4. STATUS SEGMENTED CONTROL */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Status</Text>
            <View style={styles.statusSegment}>
              {(["Planned", "Draft", "Completed"] as const).map((item) => {
                const isActive = status === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.statusTab,
                      isActive && styles.statusTabActive,
                    ]}
                    onPress={() => setStatus(item)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.statusTabText,
                        isActive && styles.statusTabTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* 5. TOPIC / CHAPTER */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>
              Topic / chapter <Text style={styles.asterisk}>*</Text>
            </Text>
            <TextInput
              value={topic}
              onChangeText={(text) => {
                setTopic(text);
                if (errors.topic) setErrors((prev) => ({ ...prev, topic: "" }));
              }}
              placeholder="e.g. Chapter 3 – Quadratic Equations"
              placeholderTextColor="#94A3B8"
              style={[styles.input, errors.topic ? styles.inputError : null]}
            />
            {errors.topic ? (
              <Text style={styles.errorText}>{errors.topic}</Text>
            ) : null}
          </View>

          {/* 6. LEARNING OBJECTIVES */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Learning objectives (optional)</Text>
            <TextInput
              value={objectives}
              onChangeText={setObjectives}
              placeholder="What will students learn?"
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={styles.textArea}
            />
          </View>

          {/* 7. TEACHING METHODOLOGY */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Teaching methodology (optional)</Text>
            <TextInput
              value={methodology}
              onChangeText={setMethodology}
              placeholder="e.g. Whiteboard derivation followed by group problem solving"
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={styles.textArea}
            />
          </View>

          {/* 8. MATERIALS & EQUIPMENT */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Materials & equipment (optional)</Text>
            <TextInput
              value={materials}
              onChangeText={setMaterials}
              placeholder="e.g. NCERT textbook, compass, graph sheets"
              placeholderTextColor="#94A3B8"
              style={styles.input}
            />
          </View>

          {/* 9. TEACHER REFLECTION */}
          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Teacher reflection (optional)</Text>
            <TextInput
              value={reflection}
              onChangeText={setReflection}
              placeholder="Private notes or follow-up reminders"
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={styles.textArea}
            />
          </View>
        </ScrollView>

        {/* 10. BOTTOM ACTIONS (PROTECTED BY DEVICE SAFE INSETS) */}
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
            accessibilityRole="button"
            accessibilityLabel="Cancel"
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.createBtn,
              isFormValid ? styles.createBtnActive : styles.createBtnDisabled,
            ]}
            onPress={handleCreatePlan}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Create plan"
          >
            <Text
              style={[
                styles.createBtnText,
                isFormValid && styles.createBtnTextActive,
              ]}
            >
              Create plan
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

  fieldGroup: {
    marginBottom: 10,
  },
  fieldLabel: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: COLORS.dark,
    marginBottom: 4,
  },
  asterisk: {
    color: COLORS.danger,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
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
  inputError: {
    borderColor: COLORS.danger,
  },
  errorText: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 10,
    color: COLORS.danger,
    marginTop: 2,
  },
  textArea: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: "#DCE1E5",
    borderRadius: RADIUS.md,
    height: 68,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 12,
    color: COLORS.dark,
  },

  // 3 columns row
  threeColumnRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 2,
  },
  col: {
    flex: 1,
  },

  // 2 columns row
  twoColumnRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  twoCol: {
    flex: 1,
  },

  // Status segmented switch
  statusSegment: {
    flexDirection: "row",
    backgroundColor: "#EEF2F6",
    borderRadius: RADIUS.md,
    padding: 2,
  },
  statusTab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 7,
    borderRadius: RADIUS.sm + 2,
  },
  statusTabActive: {
    backgroundColor: COLORS.white,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statusTabText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 12,
    color: "#64748B",
  },
  statusTabTextActive: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.dark,
  },

  // Bottom action buttons bar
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
  createBtn: {
    flex: 2,
    height: 42,
    borderRadius: RADIUS.md,
    alignItems: "center",
    justifyContent: "center",
  },
  createBtnDisabled: {
    backgroundColor: "#E2E8F0",
  },
  createBtnActive: {
    backgroundColor: COLORS.primary,
  },
  createBtnText: {
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    fontSize: 13,
    color: "#94A3B8",
  },
  createBtnTextActive: {
    color: COLORS.dark,
  },
});

export default NewLessonPlanScreen;
