import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import CustomDropdown, { DropdownItem } from "../../../components/common/CustomDropdown";
import { SaveAttendanceButton } from "../../../components/Buttons";
import { styles } from "./style";

type AttendanceStatus = "Present" | "Absent" | "Late" | "Excused" | null;

interface StudentRecord {
  id: string;
  rollNumber: string;
  name: string;
  status: AttendanceStatus;
}

const CLASS_OPTIONS: DropdownItem[] = [
  { label: "X-A", value: "X-A" },
  { label: "X-B", value: "X-B" },
  { label: "IX-A", value: "IX-A" },
  { label: "IX-B", value: "IX-B" },
  { label: "XI-Science", value: "XI-Science" },
  { label: "XII-Science", value: "XII-Science" },
];

const SESSION_OPTIONS: DropdownItem[] = [
  { label: "Daily morning register", value: "Daily morning register" },
  { label: "Period 1 - Mathematics", value: "Period 1 - Mathematics" },
  { label: "Period 2 - Physics", value: "Period 2 - Physics" },
  { label: "Period 3 - Chemistry", value: "Period 3 - Chemistry" },
  { label: "Period 4 - Biology", value: "Period 4 - Biology" },
  { label: "Afternoon register", value: "Afternoon register" },
];

const INITIAL_STUDENTS: StudentRecord[] = [
  { id: "1", rollNumber: "01", name: "Aarav Sharma", status: null },
  { id: "2", rollNumber: "02", name: "Ananya Das", status: null },
  { id: "3", rollNumber: "03", name: "Biswajit Nayak", status: null },
  { id: "4", rollNumber: "04", name: "Chinmayee Rout", status: "Absent" },
  { id: "5", rollNumber: "05", name: "Dev Mohapatra", status: "Absent" },
  { id: "6", rollNumber: "06", name: "Ishita Behera", status: "Present" },
  { id: "7", rollNumber: "07", name: "Kunal Panda", status: "Present" },
  { id: "8", rollNumber: "08", name: "Lipsa Sahoo", status: "Present" },
];

const StudentAttendanceScreen: React.FC = () => {
  const insets = useSafeAreaInsets();

  // Selection states
  const [selectedClass, setSelectedClass] = useState("X-A");
  const [registerDate, setRegisterDate] = useState("18-11-2026");
  const [selectedSession, setSelectedSession] = useState("Daily morning register");
  const [searchQuery, setSearchQuery] = useState("");

  // Student list state
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);

  // Status toggle handler
  const handleStatusChange = (id: string, status: AttendanceStatus) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? {
              ...student,
              status: student.status === status ? null : status,
            }
          : student
      )
    );
  };

  // Quick action: Mark all present
  const handleMarkAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) => ({ ...student, status: "Present" }))
    );
  };

  // Quick action: Clear
  const handleClear = () => {
    setStudents((prev) =>
      prev.map((student) => ({ ...student, status: null }))
    );
  };

  // Summary statistics calculation
  const stats = useMemo(() => {
    const total = students.length;
    const present = students.filter((s) => s.status === "Present").length;
    const absent = students.filter((s) => s.status === "Absent").length;
    const late = students.filter((s) => s.status === "Late").length;
    const excused = students.filter((s) => s.status === "Excused").length;
    const marked = students.filter((s) => s.status !== null).length;
    const attendancePercent = total > 0 ? Math.round((present / total) * 100) : 0;

    return { total, present, absent, late, excused, marked, attendancePercent };
  }, [students]);

  // Filtered student list by search query
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;
    const query = searchQuery.toLowerCase().trim();
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.rollNumber.toLowerCase().includes(query)
    );
  }, [students, searchQuery]);

  // Save register handler
  const handleSaveAttendance = () => {
    Alert.alert(
      "Attendance Saved",
      `Saved ${selectedSession} attendance for Class ${selectedClass}.\n` +
        `Present: ${stats.present}, Absent: ${stats.absent}, Late: ${stats.late}, Excused: ${stats.excused} (Total marked: ${stats.marked}/${stats.total}).`,
      [{ text: "OK" }]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. TOP ROW: CLASS & SECTION + REGISTER DATE */}
        <View style={styles.topRow}>
          <View style={styles.topCol}>
            <CustomDropdown
              label="Class & section"
              required
              value={selectedClass}
              options={CLASS_OPTIONS}
              onSelect={(item) => setSelectedClass(item.value)}
            />
          </View>

          <View style={styles.topCol}>
            <Text style={styles.fieldLabel}>
              Register date <Text style={styles.asterisk}>*</Text>
            </Text>
            <TextInput
              value={registerDate}
              onChangeText={setRegisterDate}
              placeholder="18-11-2026"
              placeholderTextColor="#94A3B8"
              style={styles.dateInput}
            />
          </View>
        </View>

        {/* 2. PERIOD / SESSION DROPDOWN */}
        <View style={styles.sessionDropdownWrap}>
          <CustomDropdown
            label="Period / session"
            required
            value={selectedSession}
            options={SESSION_OPTIONS}
            onSelect={(item) => setSelectedSession(item.value)}
          />
        </View>

        {/* 3. STAT PILLS ROW */}
        <View style={styles.statPillsRow}>
          <View style={[styles.statPill, styles.statPillTotal]}>
            <Text style={[styles.statPillText, styles.statPillTextTotal]}>
              Total {stats.total}
            </Text>
          </View>

          <View style={[styles.statPill, styles.statPillPresent]}>
            <Text style={[styles.statPillText, styles.statPillTextPresent]}>
              {stats.present} Present
            </Text>
          </View>

          <View style={[styles.statPill, styles.statPillAbsent]}>
            <Text style={[styles.statPillText, styles.statPillTextAbsent]}>
              {stats.absent} Absent
            </Text>
          </View>

          <View style={[styles.statPill, styles.statPillLate]}>
            <Text style={[styles.statPillText, styles.statPillTextLate]}>
              {stats.late} Late
            </Text>
          </View>

          <View style={[styles.statPill, styles.statPillExcused]}>
            <Text style={[styles.statPillText, styles.statPillTextExcused]}>
              {stats.excused} Excused
            </Text>
          </View>
        </View>

        {/* 4. ATTENDANCE % & QUICK ACTION BUTTONS */}
        <View style={styles.actionsRow}>
          <Text style={styles.attendancePercentText}>
            Attendance: {stats.attendancePercent}%
          </Text>

          <View style={styles.quickButtonsGroup}>
            <TouchableOpacity
              style={styles.markAllBtn}
              activeOpacity={0.8}
              onPress={handleMarkAllPresent}
            >
              <Text style={styles.markAllBtnText}>Mark all present</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.clearBtn}
              activeOpacity={0.8}
              onPress={handleClear}
            >
              <Text style={styles.clearBtnText}>Clear</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 5. SEARCH BAR */}
        <View style={styles.searchRow}>
          <Ionicons
            name="search-outline"
            size={15}
            color="#94A3B8"
            style={styles.searchIcon}
          />
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search student or roll no..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery("")}
              style={styles.clearSearchBtn}
            >
              <Ionicons name="close-circle" size={14} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>

        {/* 6. STUDENT ATTENDANCE CARDS LIST */}
        <View style={styles.cardsList}>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((student) => {
              const isPresent = student.status === "Present";
              const isAbsent = student.status === "Absent";
              const isLate = student.status === "Late";
              const isExcused = student.status === "Excused";

              return (
                <View key={student.id} style={styles.studentCard}>
                  {/* Student Roll and Name Header */}
                  <View style={styles.studentCardHeader}>
                    <View style={styles.rollBadge}>
                      <Text style={styles.rollText}>{student.rollNumber}</Text>
                    </View>
                    <Text style={styles.studentName}>{student.name}</Text>
                  </View>

                  {/* 4 Status Toggle Buttons */}
                  <View style={styles.statusButtonsRow}>
                    {/* Present */}
                    <TouchableOpacity
                      style={[
                        styles.statusToggleBtn,
                        isPresent
                          ? styles.btnPresentSelected
                          : styles.btnPresentUnselected,
                      ]}
                      activeOpacity={0.8}
                      onPress={() => handleStatusChange(student.id, "Present")}
                    >
                      <Text
                        style={
                          isPresent
                            ? styles.textSelectedWhite
                            : styles.textPresentUnselected
                        }
                      >
                        Present
                      </Text>
                    </TouchableOpacity>

                    {/* Absent */}
                    <TouchableOpacity
                      style={[
                        styles.statusToggleBtn,
                        isAbsent
                          ? styles.btnAbsentSelected
                          : styles.btnAbsentUnselected,
                      ]}
                      activeOpacity={0.8}
                      onPress={() => handleStatusChange(student.id, "Absent")}
                    >
                      <Text
                        style={
                          isAbsent
                            ? styles.textSelectedWhite
                            : styles.textAbsentUnselected
                        }
                      >
                        Absent
                      </Text>
                    </TouchableOpacity>

                    {/* Late */}
                    <TouchableOpacity
                      style={[
                        styles.statusToggleBtn,
                        isLate
                          ? styles.btnLateSelected
                          : styles.btnLateUnselected,
                      ]}
                      activeOpacity={0.8}
                      onPress={() => handleStatusChange(student.id, "Late")}
                    >
                      <Text
                        style={
                          isLate
                            ? styles.textSelectedWhite
                            : styles.textLateUnselected
                        }
                      >
                        Late
                      </Text>
                    </TouchableOpacity>

                    {/* Excused */}
                    <TouchableOpacity
                      style={[
                        styles.statusToggleBtn,
                        isExcused
                          ? styles.btnExcusedSelected
                          : styles.btnExcusedUnselected,
                      ]}
                      activeOpacity={0.8}
                      onPress={() => handleStatusChange(student.id, "Excused")}
                    >
                      <Text
                        style={
                          isExcused
                            ? styles.textSelectedWhite
                            : styles.textExcusedUnselected
                        }
                      >
                        Excused
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="people-outline" size={32} color="#CBD5E1" />
              <Text style={styles.emptyStateText}>
                No students found matching your search
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* 7. BOTTOM SAVE ATTENDANCE BUTTON */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >
        <SaveAttendanceButton
          onPress={handleSaveAttendance}
          markedCount={stats.marked}
          totalCount={stats.total}
        />
      </View>
    </View>
  );
};

export default StudentAttendanceScreen;
