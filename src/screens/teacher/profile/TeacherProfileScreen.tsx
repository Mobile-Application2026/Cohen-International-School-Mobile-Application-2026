import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../../../context/AuthContext";
import { styles } from "./style";
import { COLORS } from "../../../theme";

const TeacherProfileScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  // Fallback defaults matching profile
  const fullName = user?.name || "Saswat Mantri";
  const email = user?.email || "teacher@gmail.com";
  const phone = user?.phone || "6374214578";
  const designation = user?.designation || "Senior Faculty";
  const department = user?.department || "Science";
  const employeeId = user?.employeeId || "CIS-STAFF-001";
  const dob = user?.dob || "Pending HR records";
  const address = user?.address || "Pending HR records";
  const accountId = user?.id || "6afbfa78526cf9a257aff7c1";
  const joiningDate = user?.joiningDate || "November 17, 2026";
  const allocatedClasses = user?.allocatedClasses || "Classes: Pending schedule";
  const allocatedSubjects = user?.allocatedSubjects || "Subjects: Pending";

  // Initials calculation
  const getInitials = (name: string) => {
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase() || "SM";
  };

  const initials = getInitials(fullName);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert("Synced", "Staff profile records up to date.");
    }, 600);
  };

  const handleEditProfile = () => {
    navigation.navigate("TeacherEditProfile");
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. TOP AVATAR PROFILE CARD */}
        <View style={styles.profileHeaderCard}>
          <View style={styles.topColorBar} />

          <View style={styles.profileMainInfo}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarInitials}>{initials}</Text>
              </View>
              <View style={styles.onlineDot} />
            </View>

            <Text style={styles.profileName}>{fullName}</Text>
            <Text style={styles.profileSubtitle}>
              {designation} · {department}
            </Text>

            <View style={styles.badgesRow}>
              <View style={styles.roleBadge}>
                <Text style={styles.roleBadgeText}>Teacher</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>Active staff</Text>
              </View>
            </View>
          </View>

          {/* 3-Column Stats Row */}
          <View style={styles.statsRow}>
            <View style={[styles.statCol, styles.statColBorder]}>
              <Ionicons
                name="card-outline"
                size={16}
                color="#D97706"
                style={styles.statIcon}
              />
              <Text style={styles.statLabel}>Employee ID</Text>
              <Text style={styles.statValue} numberOfLines={1}>
                {employeeId}
              </Text>
            </View>

            <View style={[styles.statCol, styles.statColBorder]}>
              <Ionicons
                name="mail-outline"
                size={16}
                color="#D97706"
                style={styles.statIcon}
              />
              <Text style={styles.statLabel}>Email</Text>
              <Text style={styles.statValue} numberOfLines={1}>
                {email}
              </Text>
            </View>

            <View style={styles.statCol}>
              <Ionicons
                name="call-outline"
                size={16}
                color="#D97706"
                style={styles.statIcon}
              />
              <Text style={styles.statLabel}>Phone</Text>
              <Text style={styles.statValue} numberOfLines={1}>
                {phone}
              </Text>
            </View>
          </View>
        </View>

        {/* 2. PERSONAL INFORMATION */}
        <Text style={styles.sectionTitle}>Personal information</Text>
        <View style={styles.infoCard}>
          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Full name</Text>
            <Text style={styles.infoValue}>{fullName}</Text>
          </View>

          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Institutional email</Text>
            <View style={styles.infoValueWrap}>
              <Text style={styles.infoValue}>{email}</Text>
              <Ionicons name="lock-closed-outline" size={13} color="#94A3B8" />
            </View>
          </View>

          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Contact phone</Text>
            <Text style={styles.infoValue}>{phone}</Text>
          </View>

          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Date of birth</Text>
            <Text
              style={[
                styles.infoValue,
                dob.includes("Pending") && styles.infoValuePending,
              ]}
            >
              {dob}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Address</Text>
            <Text
              style={[
                styles.infoValue,
                address.includes("Pending") && styles.infoValuePending,
              ]}
            >
              {address}
            </Text>
          </View>
        </View>
        <Text style={styles.sectionFootnote}>
          To update locked records, contact HR administration.
        </Text>

        {/* 3. PROFESSIONAL RECORDS */}
        <Text style={styles.sectionTitle}>Professional records</Text>
        <View style={styles.infoCard}>
          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Staff employee ID</Text>
            <Text style={styles.infoValue}>{employeeId}</Text>
          </View>

          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Designation</Text>
            <Text style={styles.infoValue}>{designation}</Text>
          </View>

          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Department</Text>
            <Text style={styles.infoValue}>{department}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Joining date</Text>
            <Text style={styles.infoValue}>{joiningDate}</Text>
          </View>
        </View>

        {/* 4. CURRICULAR & CLASS ALLOCATIONS */}
        <View style={styles.allocationsCard}>
          <View style={styles.allocationsHeader}>
            <Ionicons name="briefcase-outline" size={15} color={COLORS.dark} />
            <Text style={styles.allocationsTitle}>
              Curricular & class allocations
            </Text>
          </View>
          <Text style={styles.allocationsDesc}>
            Managed by the Academic Coordination module. Rosters sync once
            published.
          </Text>

          <View style={styles.allocationBadges}>
            <View style={styles.allocPill}>
              <Text style={styles.allocPillText}>{allocatedClasses}</Text>
            </View>
            <View style={styles.allocPill}>
              <Text style={styles.allocPillText}>{allocatedSubjects}</Text>
            </View>
          </View>
        </View>

        {/* 5. ACCOUNT & SECURITY */}
        <Text style={styles.sectionTitle}>Account & security</Text>
        <View style={styles.infoCard}>
          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Account ID</Text>
            <Text style={styles.infoValue}>{accountId}</Text>
          </View>

          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Role authority</Text>
            <Text style={styles.infoValue}>Teacher</Text>
          </View>

          <View style={[styles.infoRow, styles.infoRowBorder]}>
            <Text style={styles.infoLabel}>Last login</Text>
            <Text style={styles.infoValue}>Active now</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Status</Text>
            <Text style={[styles.infoValue, styles.infoValueGreen]}>
              Active & in good standing
            </Text>
          </View>
        </View>

        {/* 6. BOTTOM ACTION BUTTONS */}
        <View style={styles.bottomActionsRow}>
          <TouchableOpacity
            style={styles.refreshBtn}
            activeOpacity={0.8}
            onPress={handleRefresh}
          >
            <Ionicons
              name="refresh-outline"
              size={15}
              color={COLORS.dark}
            />
            <Text style={styles.refreshBtnText}>
              {refreshing ? "Refreshing..." : "Refresh"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.editProfileBtn}
            activeOpacity={0.85}
            onPress={handleEditProfile}
          >
            <Ionicons name="pencil-outline" size={15} color={COLORS.white} />
            <Text style={styles.editProfileBtnText}>Edit profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default TeacherProfileScreen;
