import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./style";
import { COLORS } from "../../../theme";
import { NewPlanButton, AddPlanButton } from "../../../components/Buttons";

export interface LessonPlan {
  id: string;
  title: string;
  className: string;
  section: string;
  subject: string;
  date: string;
  duration: string;
  status: "Planned" | "Completed" | "Draft";
  dayName: string;
  dayNumber: number;
}

const INITIAL_LESSONS: LessonPlan[] = [
  {
    id: "1",
    title: "Fundamental Theorem of Arithmetic",
    className: "Class X",
    section: "A",
    subject: "Mathematics",
    date: "18 Nov",
    duration: "45 min",
    status: "Planned",
    dayName: "Wed",
    dayNumber: 18,
  },
  {
    id: "2",
    title: "Linear Equations in Two Variables",
    className: "Class X",
    section: "B",
    subject: "Mathematics",
    date: "18 Nov",
    duration: "40 min",
    status: "Planned",
    dayName: "Wed",
    dayNumber: 18,
  },
  {
    id: "3",
    title: "Chemical Reactions & Equations",
    className: "Class X",
    section: "B",
    subject: "Science",
    date: "19 Nov",
    duration: "45 min",
    status: "Planned",
    dayName: "Thu",
    dayNumber: 19,
  },
  {
    id: "4",
    title: "Light: Reflection & Refraction",
    className: "Class X",
    section: "A",
    subject: "Science",
    date: "19 Nov",
    duration: "45 min",
    status: "Planned",
    dayName: "Thu",
    dayNumber: 19,
  },
  {
    id: "5",
    title: "Acids, Bases & Salts",
    className: "Class X",
    section: "A",
    subject: "Chemistry",
    date: "17 Nov",
    duration: "45 min",
    status: "Completed",
    dayName: "Tue",
    dayNumber: 17,
  },
  {
    id: "6",
    title: "Coordinate Geometry",
    className: "Class IX",
    section: "A",
    subject: "Mathematics",
    date: "20 Nov",
    duration: "40 min",
    status: "Draft",
    dayName: "Fri",
    dayNumber: 20,
  },
];

const WEEK_DAYS = [
  { day: "Mon", date: 16 },
  { day: "Tue", date: 17 },
  { day: "Wed", date: 18 },
  { day: "Thu", date: 19 },
  { day: "Fri", date: 20 },
  { day: "Sat", date: 21 },
];

const LessonPlannerScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  // State
  const [activeTab, setActiveTab] = useState<"list" | "agenda">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"All" | "Planned" | "Completed" | "Draft">("All");
  const [selectedDayNumber, setSelectedDayNumber] = useState(18); // Wednesday default

  // Navigation handlers
  const handleOpenNewPlan = () => {
    navigation.navigate("NewLessonPlan");
  };

  // Metrics summary
  const metrics = useMemo(() => {
    const total = INITIAL_LESSONS.length;
    const planned = INITIAL_LESSONS.filter((item) => item.status === "Planned").length;
    const done = INITIAL_LESSONS.filter((item) => item.status === "Completed").length;
    const drafts = INITIAL_LESSONS.filter((item) => item.status === "Draft").length;
    return { total, planned, done, drafts };
  }, []);

  // Filtered lessons for List View
  const listLessons = useMemo(() => {
    return INITIAL_LESSONS.filter((item) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.className.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || item.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  // Lessons for Weekly Agenda View
  const agendaLessons = useMemo(() => {
    return INITIAL_LESSONS.filter((item) => item.dayNumber === selectedDayNumber);
  }, [selectedDayNumber]);

  const selectedDayInfo = useMemo(() => {
    const found = WEEK_DAYS.find((d) => d.date === selectedDayNumber);
    const dayNameFull =
      found?.day === "Mon"
        ? "Monday"
        : found?.day === "Tue"
        ? "Tuesday"
        : found?.day === "Wed"
        ? "Wednesday"
        : found?.day === "Thu"
        ? "Thursday"
        : found?.day === "Fri"
        ? "Friday"
        : "Saturday";
    return {
      day: found?.day || "Wed",
      date: found?.date || 18,
      fullName: `${dayNameFull}, ${found?.date || 18} Nov`,
      isToday: selectedDayNumber === 18,
    };
  }, [selectedDayNumber]);

  // Render Lesson Card
  const renderLessonCard = (item: LessonPlan) => {
    const isPlanned = item.status === "Planned";
    const isCompleted = item.status === "Completed";
    const isDraft = item.status === "Draft";

    return (
      <View key={item.id} style={styles.lessonCard}>
        <View style={styles.lessonCardHeader}>
          <Text style={styles.lessonTitle}>{item.title}</Text>
          <View
            style={[
              styles.statusBadge,
              isPlanned && styles.statusBadgePlanned,
              isCompleted && styles.statusBadgeCompleted,
              isDraft && styles.statusBadgeDraft,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isPlanned && styles.statusTextPlanned,
                isCompleted && styles.statusTextCompleted,
                isDraft && styles.statusTextDraft,
              ]}
            >
              {item.status}
            </Text>
          </View>
        </View>

        <Text style={styles.lessonSubtitle}>
          {item.className}-{item.section} · {item.subject}
        </Text>

        <View style={styles.lessonFooter}>
          <View style={styles.footerMetaItem}>
            <Ionicons name="calendar-outline" size={12} color="#64748B" />
            <Text style={styles.footerMetaText}>{item.date}</Text>
          </View>
          <View style={styles.footerMetaItem}>
            <Ionicons name="time-outline" size={12} color="#64748B" />
            <Text style={styles.footerMetaText}>{item.duration}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. TOP VIEW TOGGLE */}
        <View style={styles.viewToggleContainer}>
          <TouchableOpacity
            style={[
              styles.viewToggleBtn,
              activeTab === "list" && styles.viewToggleBtnActive,
            ]}
            onPress={() => setActiveTab("list")}
            activeOpacity={0.8}
          >
            <Ionicons
              name="list-outline"
              size={14}
              color={activeTab === "list" ? COLORS.dark : "#64748B"}
            />
            <Text
              style={[
                styles.viewToggleText,
                activeTab === "list" && styles.viewToggleTextActive,
              ]}
            >
              List view
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.viewToggleBtn,
              activeTab === "agenda" && styles.viewToggleBtnActive,
            ]}
            onPress={() => setActiveTab("agenda")}
            activeOpacity={0.8}
          >
            <Ionicons
              name="calendar-outline"
              size={14}
              color={activeTab === "agenda" ? COLORS.dark : "#64748B"}
            />
            <Text
              style={[
                styles.viewToggleText,
                activeTab === "agenda" && styles.viewToggleTextActive,
              ]}
            >
              Weekly agenda
            </Text>
          </TouchableOpacity>
        </View>

        {/* 2. SUMMARY METRIC CARDS */}
        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <Text style={styles.metricValue}>{metrics.total}</Text>
            <Text style={styles.metricLabel}>Total</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={[styles.metricValue, styles.metricValuePlanned]}>
              {metrics.planned}
            </Text>
            <Text style={styles.metricLabel}>Planned</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={[styles.metricValue, styles.metricValueDone]}>
              {metrics.done}
            </Text>
            <Text style={styles.metricLabel}>Done</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={[styles.metricValue, styles.metricValueDraft]}>
              {metrics.drafts}
            </Text>
            <Text style={styles.metricLabel}>Drafts</Text>
          </View>
        </View>

        {/* 3. CONTENT PER VIEW */}
        {activeTab === "list" ? (
          <>
            {/* Search Input */}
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
                placeholder="Search by title or topic..."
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

            {/* Filter Chips */}
            <View style={styles.filtersRow}>
              {(["All", "Planned", "Completed", "Draft"] as const).map(
                (filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <TouchableOpacity
                      key={filter}
                      style={[
                        styles.filterChip,
                        isActive && styles.filterChipActive,
                      ]}
                      onPress={() => setActiveFilter(filter)}
                      activeOpacity={0.75}
                    >
                      <Text
                        style={[
                          styles.filterChipText,
                          isActive && styles.filterChipTextActive,
                        ]}
                      >
                        {filter}
                      </Text>
                    </TouchableOpacity>
                  );
                }
              )}
            </View>

            {/* Lessons List */}
            <View style={styles.cardsList}>
              {listLessons.length > 0 ? (
                listLessons.map(renderLessonCard)
              ) : (
                <View style={styles.emptyState}>
                  <Ionicons name="book-outline" size={34} color="#CBD5E1" />
                  <Text style={styles.emptyStateText}>
                    No lesson plans found
                  </Text>
                </View>
              )}
            </View>
          </>
        ) : (
          <>
            {/* Week Navigator */}
            <View style={styles.weekNavigatorRow}>
              <View style={styles.weekNavButtons}>
                <TouchableOpacity style={styles.weekNavArrow} activeOpacity={0.7}>
                  <Ionicons name="chevron-back" size={13} color={COLORS.dark} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.weekNavArrow} activeOpacity={0.7}>
                  <Ionicons name="chevron-forward" size={13} color={COLORS.dark} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.currentWeekBtn} activeOpacity={0.7}>
                  <Text style={styles.currentWeekText}>Current week</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.weekRangeContainer}>
                <Text style={styles.weekRangeLabel}>Week of</Text>
                <Text style={styles.weekRangeText}>16 Nov – 21 Nov</Text>
              </View>
            </View>

            {/* Days Strip */}
            <View style={styles.daysStrip}>
              {WEEK_DAYS.map((day) => {
                const isActive = day.date === selectedDayNumber;
                const hasPlans = INITIAL_LESSONS.some(
                  (l) => l.dayNumber === day.date
                );

                return (
                  <TouchableOpacity
                    key={day.date}
                    style={[styles.dayPill, isActive && styles.dayPillActive]}
                    onPress={() => setSelectedDayNumber(day.date)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.dayName,
                        isActive && styles.dayNameActive,
                      ]}
                    >
                      {day.day}
                    </Text>
                    <Text
                      style={[
                        styles.dayDate,
                        isActive && styles.dayDateActive,
                      ]}
                    >
                      {day.date}
                    </Text>
                    {hasPlans && (
                      <View
                        style={[
                          styles.dayDot,
                          isActive && styles.dayDotActive,
                        ]}
                      />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Daily Header */}
            <View style={styles.agendaDayHeader}>
              <View>
                <Text style={styles.agendaDayTitle}>
                  {selectedDayInfo.fullName}
                </Text>
                <Text style={styles.agendaDaySubtitle}>
                  {agendaLessons.length}{" "}
                  {agendaLessons.length === 1 ? "plan" : "plans"}
                  {selectedDayInfo.isToday ? " · Today" : ""}
                </Text>
              </View>

              {/* AddPlanButton as modular component */}
              <AddPlanButton onPress={handleOpenNewPlan} />
            </View>

            {/* Daily Plans List */}
            <View style={styles.cardsList}>
              {agendaLessons.length > 0 ? (
                agendaLessons.map(renderLessonCard)
              ) : (
                <View style={styles.emptyState}>
                  <Ionicons
                    name="calendar-clear-outline"
                    size={32}
                    color="#CBD5E1"
                  />
                  <Text style={styles.emptyStateText}>
                    No plans scheduled for this day
                  </Text>
                </View>
              )}
            </View>
          </>
        )}
      </ScrollView>

      {/* 4. FLOATING ACTION BUTTON AS MODULAR COMPONENT */}
      <NewPlanButton onPress={handleOpenNewPlan} />
    </View>
  );
};

export default LessonPlannerScreen;
