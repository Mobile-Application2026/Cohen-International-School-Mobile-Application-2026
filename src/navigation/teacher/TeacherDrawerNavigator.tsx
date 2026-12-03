import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import {
  createDrawerNavigator,
  DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { DrawerActions } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { useAuth } from "../../context/AuthContext";
import TeacherTabNavigator from "./TeacherTabNavigator";
import StudentAttendanceScreen from "../../screens/teacher/StudentAttendance/StudentAttendanceScreen";
import CircularsNoticesScreen from "../../screens/teacher/notices/CircularsNoticesScreen";
import Header from "../../components/Header/Header";

import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../theme";
import { TeacherDrawerParamList } from "../types";

const Drawer = createDrawerNavigator<TeacherDrawerParamList>();

type DrawerItemProps = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  isActive?: boolean;
  onPress: () => void;
};

const DrawerItem: React.FC<DrawerItemProps> = ({
  icon,
  label,
  isActive = false,
  onPress,
}) => (
  <TouchableOpacity
    style={[styles.drawerItem, isActive && styles.drawerItemActive]}
    onPress={onPress}
    activeOpacity={0.75}
  >
    <Ionicons
      name={icon}
      size={19}
      color={isActive ? COLORS.primary : "#1E293B"}
    />
    <Text
      style={[styles.drawerItemText, isActive && styles.drawerItemTextActive]}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

const TeacherDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  // Determine currently active screen / tab
  const currentDrawerRoute = props.state.routes[props.state.index];
  let activeKey = "Home";

  if (currentDrawerRoute.name === "TeacherMainTabs") {
    const tabState = currentDrawerRoute.state;
    if (tabState && typeof tabState.index === "number") {
      activeKey = tabState.routes[tabState.index]?.name || "Home";
    }
  } else {
    activeKey = currentDrawerRoute.name;
  }

  const navigateToTab = (
    tabName: "Home" | "Lessons" | "Punch" | "Leaves" | "Profile"
  ) => {
    props.navigation.dispatch(DrawerActions.closeDrawer());
    props.navigation.navigate("TeacherMainTabs" as any, {
      screen: tabName,
    });
  };

  const navigateToDrawerScreen = (screenName: keyof TeacherDrawerParamList) => {
    props.navigation.dispatch(DrawerActions.closeDrawer());
    props.navigation.navigate(screenName as any);
  };

  const handleSignOut = async () => {
    await logout();
  };

  // Extract initials from user name
  const displayName = user?.name || "Saswat Mantri";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.container}>
      {/* TOP BRAND HEADER (DARK SECTION) */}
      <View
        style={[
          styles.drawerHeader,
          { paddingTop: Math.max(insets.top, 16) + 8 },
        ]}
      >
        <View style={styles.userRow}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials || "SM"}</Text>
          </View>

          <View style={styles.userTextContainer}>
            <Text style={styles.userName} numberOfLines={1}>
              {displayName}
            </Text>
            <Text style={styles.userSubtitle} numberOfLines={1}>
              {user?.designation || "Senior Faculty · Science"}
            </Text>
          </View>
        </View>

        {/* MODE BADGE */}
        <View style={styles.badgePill}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>Teacher mode · v1.0</Text>
        </View>
      </View>

      {/* MENU SECTION (WHITE SECTION) */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.menuContainer}
      >
        {/* SECTION 1: TEACHERS & HRMS */}
        <Text style={styles.sectionHeader}>TEACHERS & HRMS</Text>

        <DrawerItem
          icon="home-outline"
          label="Faculty Portal"
          isActive={activeKey === "Home"}
          onPress={() => navigateToTab("Home")}
        />

        <DrawerItem
          icon="book-outline"
          label="Lesson Planner"
          isActive={activeKey === "Lessons"}
          onPress={() => navigateToTab("Lessons")}
        />

        <DrawerItem
          icon="time-outline"
          label="Staff Attendance"
          isActive={activeKey === "Punch"}
          onPress={() => navigateToTab("Punch")}
        />

        <DrawerItem
          icon="calendar-outline"
          label="Leave Management"
          isActive={activeKey === "Leaves"}
          onPress={() => navigateToTab("Leaves")}
        />

        <DrawerItem
          icon="person-outline"
          label="My Profile"
          isActive={activeKey === "Profile"}
          onPress={() => navigateToTab("Profile")}
        />

        {/* SECTION 2: CLASSROOM */}
        <Text style={styles.sectionHeader}>CLASSROOM</Text>

        <DrawerItem
          icon="checkbox-outline"
          label="Student Attendance"
          isActive={activeKey === "StudentAttendance"}
          onPress={() => navigateToDrawerScreen("StudentAttendance")}
        />

        <DrawerItem
          icon="notifications-outline"
          label="Circulars & Notices"
          isActive={activeKey === "CircularsNotices"}
          onPress={() => navigateToDrawerScreen("CircularsNotices")}
        />
      </ScrollView>

      {/* FOOTER: LOGOUT */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 16) + 4 },
        ]}
      >
        <TouchableOpacity
          style={styles.signOutButton}
          activeOpacity={0.7}
          onPress={handleSignOut}
        >
          <Ionicons name="log-out-outline" size={20} color={COLORS.danger} />
          <Text style={styles.signOutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const TeacherDrawerNavigator: React.FC = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <TeacherDrawerContent {...props} />}
      screenOptions={({ route }) => ({
        header: () => (
          <Header
            title={
              route.name === "StudentAttendance"
                ? "Student Attendance"
                : route.name === "CircularsNotices"
                  ? "Circulars & Notices"
                  : "Faculty Portal"
            }
            isHome={route.name === "TeacherMainTabs"}
          />
        ),
        headerShown: true,
        drawerType: "front",
        swipeEnabled: false,
        overlayColor: "rgba(0,0,0,0.45)",
        drawerStyle: {
          width: "78%",
          backgroundColor: COLORS.white,
        },
      })}
    >
      <Drawer.Screen
        name="TeacherMainTabs"
        component={TeacherTabNavigator}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name="StudentAttendance"
        component={StudentAttendanceScreen}
        options={{ title: "Student Attendance" }}
      />
      <Drawer.Screen
        name="CircularsNotices"
        component={CircularsNoticesScreen}
        options={{ title: "Circulars & Notices" }}
      />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  drawerHeader: {
    backgroundColor: "#0B1C2C",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0B1C2C",
  },
  userTextContainer: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  userSubtitle: {
    fontSize: 11,
    fontWeight: "400",
    color: "#8FA0B3",
    marginTop: 2,
  },
  badgePill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 16,
    marginTop: 12,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2ED573",
    marginRight: 6,
  },
  badgeText: {
    fontSize: 11,
    color: "#68B0A5",
    fontWeight: "500",
  },
  menuContainer: {
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  sectionHeader: {
    fontSize: 10,
    fontWeight: "700",
    color: "#64748B",
    letterSpacing: 0.8,
    marginTop: 14,
    marginBottom: 6,
    marginLeft: 12,
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 9,
    paddingHorizontal: 12,
    marginHorizontal: 4,
    marginVertical: 2,
    borderRadius: 8,
  },
  drawerItemActive: {
    backgroundColor: "#0B1C2C",
  },
  drawerItemText: {
    marginLeft: 12,
    fontSize: 13,
    fontWeight: "500",
    color: "#0F172A",
  },
  drawerItemTextActive: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 8,
    paddingHorizontal: 16,
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  signOutText: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.danger,
  },
});

export default TeacherDrawerNavigator;
