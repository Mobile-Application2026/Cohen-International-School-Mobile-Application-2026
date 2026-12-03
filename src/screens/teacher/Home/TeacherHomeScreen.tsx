
import React from "react";
import { View, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { useAuth } from "../../../context/AuthContext";

import DashboardStatCard from "../../../components/cards/DashboardStatCard";
import AppButton from "../../../components/Buttons/AppButton";

import TeacherWelcomeBanner from "../../../components/teacher/TeacherWelcomeBanner";
import TeacherScheduleCard from "../../../components/teacher/TeacherScheduleCard";
import TeacherAttendanceCard from "../../../components/teacher/TeacherAttendanceCard";
import TeacherPendingTasksCard from "../../../components/teacher/TeacherPendingTasksCard";

import { styles } from "./style";

const TeacherHomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user } = useAuth();

  // Extract first name for greeting
  const fullName = user?.name || "Saswat Mantri";
  const firstName = fullName.split(" ")[0] || "Saswat";

  // Current day name
  const dayName = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
  }).format(new Date());

  // Navigation handlers
  const handleMarkStudentAttendance = () => {
    navigation.navigate("StudentAttendance");
  };

  const handlePunchAttendance = () => {
    navigation.navigate("Punch");
  };

  const handleFullTimetable = () => {
    navigation.navigate("Lessons");
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. TOP WELCOME BANNER */}
        <TeacherWelcomeBanner
          teacherName={firstName}
          designation={user?.designation || "Senior Faculty · Science"}
          onCheckedInPress={handlePunchAttendance}
          onMarkAttendancePress={handleMarkStudentAttendance}
        />

        {/* 2. 2X2 STAT GRID */}
        <View style={styles.statsGrid}>
          <DashboardStatCard
            title="Today's classes"
            value="0"
            unit="Periods"
            subtitle="0 done · 0 active"
            icon="book-outline"
            iconColor="#1E293B"
            iconBg="#F1F5F9"
          />

          <DashboardStatCard
            title="Staff attendance"
            value="08:00"
            unit="AM"
            subtitle="Biometric synced"
            icon="finger-print-outline"
            iconColor="#0D9488"
            iconBg="#F0FDFA"
          />

          <DashboardStatCard
            title="Pending work"
            value="0"
            unit="Tasks"
            subtitle="24 Term 1 viva papers"
            icon="time-outline"
            iconColor="#D97706"
            iconBg="#FFFBEB"
          />

          <DashboardStatCard
            title="Leave balance"
            value="10 / 10"
            unit="CL / ML"
            subtitle="1 request pending"
            icon="calendar-outline"
            iconColor="#6366F1"
            iconBg="#EEF2FF"
          />
        </View>

        {/* 3. TODAY'S SCHEDULE */}
        <TeacherScheduleCard
          dayName={dayName}
          onFullTimetablePress={handleFullTimetable}
        />

        {/* 4. STAFF ATTENDANCE STATUS */}
        <TeacherAttendanceCard
          statusText="Checked in"
          punchInTime="08:00 AM"
          workingElapsed="0h 00m"
          shiftTarget="7h 30m"
          method="Biometric terminal"
          progressPercent={84}
        />

        {/* 5. PENDING ACADEMIC TASKS */}
        <TeacherPendingTasksCard
          title="Nothing needs action"
          description="Items for school approval will appear here."
        />
      </ScrollView>
    </View>
  );
};

export default TeacherHomeScreen;
