import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./style";
import { COLORS } from "../../../theme";
import { ApplyLeaveButton } from "../../../components/Buttons";

export interface LeaveQuota {
  id: string;
  category: string;
  title: string;
  daysLeft: number;
  totalDays: number;
  usedDays: number;
  percentUsed: number;
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  barColor: string;
}

export interface LeaveApplication {
  id: string;
  type: string;
  dates: string;
  reason: string;
  status: "Approved" | "Pending" | "Rejected" | "Withdrawn";
  remark?: string;
}

const INITIAL_QUOTAS: LeaveQuota[] = [
  {
    id: "casual",
    category: "General & family matters",
    title: "Casual Leave",
    daysLeft: 11,
    totalDays: 12,
    usedDays: 1,
    percentUsed: 8,
    iconName: "briefcase-outline",
    iconColor: "#475569",
    iconBg: "#F1F5F9",
    barColor: COLORS.primary,
  },
  {
    id: "medical",
    category: "Health & wellness",
    title: "Medical Leave",
    daysLeft: 10,
    totalDays: 10,
    usedDays: 0,
    percentUsed: 0,
    iconName: "pulse-outline",
    iconColor: "#E11D48",
    iconBg: "#FFE4E6",
    barColor: "#E11D48",
  },
  {
    id: "academic",
    category: "Conferences & training",
    title: "Academic / Duty",
    daysLeft: 5,
    totalDays: 5,
    usedDays: 0,
    percentUsed: 0,
    iconName: "ribbon-outline",
    iconColor: "#059669",
    iconBg: "#DCFCE7",
    barColor: "#059669",
  },
  {
    id: "compensatory",
    category: "Extra duty & weekend credit",
    title: "Compensatory Leave",
    daysLeft: 4,
    totalDays: 4,
    usedDays: 0,
    percentUsed: 0,
    iconName: "time-outline",
    iconColor: "#D97706",
    iconBg: "#FEF3C7",
    barColor: "#D97706",
  },
];

const INITIAL_APPLICATIONS: LeaveApplication[] = [
  {
    id: "1",
    type: "Casual Leave",
    dates: "4 Nov · 1 day",
    reason: "Family function",
    status: "Approved",
  },
  {
    id: "2",
    type: "Medical Leave",
    dates: "21 Nov · 1 day",
    reason: "Medical check-up",
    status: "Pending",
  },
  {
    id: "3",
    type: "Academic / Duty",
    dates: "10 Nov – 11 Nov · 2 days",
    reason: "Science teachers' conference",
    status: "Rejected",
    remark: "Remark: Term 1 viva exams overlap with these dates.",
  },
  {
    id: "4",
    type: "Compensatory Leave",
    dates: "13 Nov · 1 day",
    reason: "Weekend invigilation credit",
    status: "Withdrawn",
  },
];

type FilterType = "All" | "Pending" | "Approved" | "Rejected" | "Withdrawn";

const LeaveManagementScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  // State
  const [quotas] = useState<LeaveQuota[]>(INITIAL_QUOTAS);
  const [applications, setApplications] = useState<LeaveApplication[]>(INITIAL_APPLICATIONS);
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  // Navigation to Apply Leave Screen
  const handleApplyPress = () => {
    navigation.navigate("ApplyLeave");
  };

  // Withdraw Request Logic
  const handleWithdraw = (id: string, type: string) => {
    Alert.alert(
      "Withdraw Application",
      `Are you sure you want to withdraw your ${type} request?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Withdraw",
          style: "destructive",
          onPress: () => {
            setApplications((prev) =>
              prev.map((app) =>
                app.id === id ? { ...app, status: "Withdrawn" } : app
              )
            );
            Alert.alert("Success", "Your leave application has been withdrawn.");
          },
        },
      ]
    );
  };

  // Dynamic Counts for Filter Pills
  const counts = useMemo(() => {
    return {
      all: applications.length,
      pending: applications.filter((a) => a.status === "Pending").length,
      approved: applications.filter((a) => a.status === "Approved").length,
      rejected: applications.filter((a) => a.status === "Rejected").length,
      withdrawn: applications.filter((a) => a.status === "Withdrawn").length,
    };
  }, [applications]);

  // Filtered Applications
  const filteredApps = useMemo(() => {
    if (activeFilter === "All") return applications;
    return applications.filter((a) => a.status === activeFilter);
  }, [applications, activeFilter]);

  const filterTabs: { label: FilterType; count: number }[] = [
    { label: "All", count: counts.all },
    { label: "Pending", count: counts.pending },
    { label: "Approved", count: counts.approved },
    { label: "Rejected", count: counts.rejected },
    { label: "Withdrawn", count: counts.withdrawn },
  ];

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. ACADEMIC SESSION QUOTAS HEADER */}
        <View style={styles.quotasHeaderRow}>
          <Text style={styles.quotasTitle}>Academic session quotas</Text>
          <View style={styles.sessionBadge}>
            <Text style={styles.sessionBadgeText}>AY 2026-27 · Provisional</Text>
          </View>
        </View>
        <Text style={styles.quotasSubtext}>
          Sundays are excluded from instructional duty deductions.
        </Text>

        {/* 2. 2x2 QUOTA CARDS GRID */}
        <View style={styles.quotasGrid}>
          {quotas.map((q) => (
            <View key={q.id} style={styles.quotaCard}>
              <Text style={styles.quotaCategory} numberOfLines={1}>
                {q.category}
              </Text>
              <Text style={styles.quotaTitle} numberOfLines={1}>
                {q.title}
              </Text>

              <View style={styles.quotaMiddleRow}>
                <View style={styles.quotaNumberWrap}>
                  <Text style={styles.quotaNumber}>{q.daysLeft}</Text>
                  <Text style={styles.quotaTotalDays}>
                    days left of {q.totalDays}
                  </Text>
                </View>

                <View style={[styles.quotaIconWrap, { backgroundColor: q.iconBg }]}>
                  <Ionicons name={q.iconName} size={15} color={q.iconColor} />
                </View>
              </View>

              <View style={styles.quotaFooter}>
                <Text style={styles.quotaUsedText}>Used: {q.usedDays} day{q.usedDays === 1 ? "" : "s"}</Text>
                <Text style={styles.quotaPercentText}>{q.percentUsed}%</Text>
              </View>

              <View style={styles.quotaProgressTrack}>
                <View
                  style={[
                    styles.quotaProgressFill,
                    {
                      width: `${Math.min(q.percentUsed, 100)}%`,
                      backgroundColor: q.barColor,
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>

        {/* 3. APPLY FOR LEAVE BUTTON */}
        <View style={styles.applyBtnContainer}>
          <ApplyLeaveButton onPress={handleApplyPress} />
        </View>

        {/* 4. MY LEAVE APPLICATIONS SECTION */}
        <Text style={styles.sectionTitle}>My leave applications</Text>

        {/* Filter Pills with Horizontal Scroll (No indicator or ugly bar) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtersScroll}
          contentContainerStyle={styles.filtersRow}
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.label;
            return (
              <TouchableOpacity
                key={tab.label}
                style={[
                  styles.filterPill,
                  isActive && styles.filterPillActive,
                ]}
                activeOpacity={0.75}
                onPress={() => setActiveFilter(tab.label)}
              >
                <Text
                  style={[
                    styles.filterPillText,
                    isActive && styles.filterPillTextActive,
                  ]}
                >
                  {tab.label}
                </Text>

                <View
                  style={[
                    styles.filterCountBadge,
                    isActive && styles.filterCountBadgeActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterCountText,
                      isActive && styles.filterCountTextActive,
                    ]}
                  >
                    {tab.count}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 5. APPLICATIONS LIST */}
        <View style={styles.applicationsList}>
          {filteredApps.length > 0 ? (
            filteredApps.map((app) => {
              const isApproved = app.status === "Approved";
              const isPending = app.status === "Pending";
              const isRejected = app.status === "Rejected";
              const isWithdrawn = app.status === "Withdrawn";

              return (
                <View key={app.id} style={styles.appCard}>
                  <View style={styles.appCardHeader}>
                    <Text style={styles.appCardTitle}>{app.type}</Text>

                    <View
                      style={[
                        styles.appBadge,
                        isApproved && styles.appBadgeApproved,
                        isPending && styles.appBadgePending,
                        isRejected && styles.appBadgeRejected,
                        isWithdrawn && styles.appBadgeWithdrawn,
                      ]}
                    >
                      <Text
                        style={[
                          styles.appBadgeText,
                          isApproved && styles.appBadgeTextApproved,
                          isPending && styles.appBadgeTextPending,
                          isRejected && styles.appBadgeTextRejected,
                          isWithdrawn && styles.appBadgeTextWithdrawn,
                        ]}
                      >
                        {app.status}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.appCardDates}>{app.dates}</Text>
                  <Text style={styles.appCardReason}>{app.reason}</Text>

                  {/* Pending Withdraw Button */}
                  {isPending && (
                    <TouchableOpacity
                      style={styles.withdrawBtn}
                      activeOpacity={0.75}
                      onPress={() => handleWithdraw(app.id, app.type)}
                    >
                      <Text style={styles.withdrawBtnText}>Withdraw request</Text>
                    </TouchableOpacity>
                  )}

                  {/* Rejected Remark Box */}
                  {isRejected && app.remark && (
                    <View style={styles.remarkBox}>
                      <Text style={styles.remarkText}>{app.remark}</Text>
                    </View>
                  )}
                </View>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={32} color="#CBD5E1" />
              <Text style={styles.emptyStateText}>
                No {activeFilter === "All" ? "" : activeFilter.toLowerCase()} leave applications found
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default LeaveManagementScreen;
