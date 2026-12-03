import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "../../../context/AuthContext";
import { styles } from "./style";
import { COLORS } from "../../../theme";

const TeacherEditProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { user, updateUser } = useAuth();

  // 1. Personal Information State
  const [name, setName] = useState(user?.name || "Saswat Mantri");
  const [email, setEmail] = useState(user?.email || "teacher@gmail.com");
  const [phone, setPhone] = useState(user?.phone || "6374214578");
  const [dob, setDob] = useState(
    user?.dob && !user.dob.includes("Pending") ? user.dob : "15-08-1988"
  );
  const [address, setAddress] = useState(
    user?.address && !user.address.includes("Pending")
      ? user.address
      : "Plot 142, Silicon Hills, Bhubaneswar"
  );

  // 2. Professional Records State
  const [employeeId, setEmployeeId] = useState(user?.employeeId || "CIS-STAFF-001");
  const [designation, setDesignation] = useState(user?.designation || "Senior Faculty");
  const [department, setDepartment] = useState(user?.department || "Science");
  const [joiningDate, setJoiningDate] = useState(user?.joiningDate || "November 17, 2026");

  // 3. Curricular & Class Allocations State
  const [allocatedClasses, setAllocatedClasses] = useState(
    user?.allocatedClasses || "Class X-A, Class X-B"
  );
  const [allocatedSubjects, setAllocatedSubjects] = useState(
    user?.allocatedSubjects || "Mathematics, Physics"
  );

  const [saving, setSaving] = useState(false);

  // Initials calculation
  const getInitials = (val: string) => {
    const parts = val.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return val.slice(0, 2).toUpperCase() || "SM";
  };

  const initials = getInitials(name);

  // Save changes handler
  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Validation Error", "Full name cannot be empty.");
      return;
    }
    if (!phone.trim()) {
      Alert.alert("Validation Error", "Contact phone cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      await updateUser({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        dob: dob.trim(),
        address: address.trim(),
        employeeId: employeeId.trim(),
        designation: designation.trim(),
        department: department.trim(),
        joiningDate: joiningDate.trim(),
        allocatedClasses: allocatedClasses.trim(),
        allocatedSubjects: allocatedSubjects.trim(),
      });

      Alert.alert(
        "Profile Updated",
        "All profile information has been saved successfully.",
        [
          {
            text: "OK",
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert("Error", "Could not save profile changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header with Avatar & Title */}
        <View style={styles.editHeader}>
          <View style={styles.editAvatar}>
            <Text style={styles.editAvatarText}>{initials}</Text>
          </View>
          <Text style={styles.editTitle}>Edit Profile</Text>
          <Text style={styles.editSubtitle}>
            Update your personal and professional records
          </Text>
        </View>

        {/* SECTION 1: PERSONAL INFORMATION */}
        <View style={styles.editSectionHeader}>
          <Ionicons name="person-outline" size={14} color={COLORS.dark} />
          <Text style={styles.editSectionTitle}>Personal Information</Text>
        </View>

        <View style={styles.editFormCard}>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Full name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="e.g. Saswat Mantri"
              placeholderTextColor="#94A3B8"
              style={styles.formInput}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Institutional email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="e.g. teacher@gmail.com"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.formInput}
            />
          </View>

          <View style={styles.formGroupRow}>
            <View style={styles.formCol}>
              <Text style={styles.formLabel}>Contact phone</Text>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="e.g. 6374214578"
                placeholderTextColor="#94A3B8"
                keyboardType="phone-pad"
                style={styles.formInput}
              />
            </View>

            <View style={styles.formCol}>
              <Text style={styles.formLabel}>Date of birth</Text>
              <TextInput
                value={dob}
                onChangeText={setDob}
                placeholder="15-08-1988"
                placeholderTextColor="#94A3B8"
                style={styles.formInput}
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Residential address</Text>
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Enter your residential address"
              placeholderTextColor="#94A3B8"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              style={styles.formTextArea}
            />
          </View>
        </View>

        {/* SECTION 2: PROFESSIONAL RECORDS */}
        <View style={styles.editSectionHeader}>
          <Ionicons name="ribbon-outline" size={14} color={COLORS.dark} />
          <Text style={styles.editSectionTitle}>Professional Records</Text>
        </View>

        <View style={styles.editFormCard}>
          <View style={styles.formGroupRow}>
            <View style={styles.formCol}>
              <Text style={styles.formLabel}>Employee ID</Text>
              <TextInput
                value={employeeId}
                onChangeText={setEmployeeId}
                placeholder="CIS-STAFF-001"
                placeholderTextColor="#94A3B8"
                style={styles.formInput}
              />
            </View>

            <View style={styles.formCol}>
              <Text style={styles.formLabel}>Joining date</Text>
              <TextInput
                value={joiningDate}
                onChangeText={setJoiningDate}
                placeholder="November 17, 2026"
                placeholderTextColor="#94A3B8"
                style={styles.formInput}
              />
            </View>
          </View>

          <View style={styles.formGroupRow}>
            <View style={styles.formCol}>
              <Text style={styles.formLabel}>Designation</Text>
              <TextInput
                value={designation}
                onChangeText={setDesignation}
                placeholder="e.g. Senior Faculty"
                placeholderTextColor="#94A3B8"
                style={styles.formInput}
              />
            </View>

            <View style={styles.formCol}>
              <Text style={styles.formLabel}>Department</Text>
              <TextInput
                value={department}
                onChangeText={setDepartment}
                placeholder="e.g. Science"
                placeholderTextColor="#94A3B8"
                style={styles.formInput}
              />
            </View>
          </View>
        </View>

        {/* SECTION 3: CURRICULAR & CLASS ALLOCATIONS */}
        <View style={styles.editSectionHeader}>
          <Ionicons name="briefcase-outline" size={14} color={COLORS.dark} />
          <Text style={styles.editSectionTitle}>Curricular Allocations</Text>
        </View>

        <View style={styles.editFormCard}>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Allocated classes</Text>
            <TextInput
              value={allocatedClasses}
              onChangeText={setAllocatedClasses}
              placeholder="e.g. Class X-A, Class X-B"
              placeholderTextColor="#94A3B8"
              style={styles.formInput}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Allocated subjects</Text>
            <TextInput
              value={allocatedSubjects}
              onChangeText={setAllocatedSubjects}
              placeholder="e.g. Mathematics, Physics"
              placeholderTextColor="#94A3B8"
              style={styles.formInput}
            />
          </View>
        </View>

        {/* Action Buttons */}
        <TouchableOpacity
          style={styles.saveChangesBtn}
          activeOpacity={0.85}
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.saveChangesText}>
            {saving ? "Saving Changes..." : "Save Changes"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelTextBtn}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default TeacherEditProfileScreen;
