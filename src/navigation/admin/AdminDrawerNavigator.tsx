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

import TabNavigator from "./AdminTabNavigator";
import TeacherNavigator from "./stacks/TeacherNavigator";
import { useAuth } from "../../context/AuthContext";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../../theme";
import { AdminDrawerParamList } from "../types";

const Drawer = createDrawerNavigator<AdminDrawerParamList>();

const AdminDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const navigateTo = (screenName: keyof AdminDrawerParamList) => {
    props.navigation.dispatch(DrawerActions.closeDrawer());
    props.navigation.navigate(screenName as any);
  };

  const handleSignOut = async () => {
    await logout();
  };

  return (
    <View style={styles.container}>
      {/* BRAND HEADER */}
      <View
        style={[
          styles.drawerHeader,
          { paddingTop: SPACING.md + insets.top },
        ]}
      >
        <View style={styles.brandIcon}>
          <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.primary} />
        </View>
        <View style={styles.brandTextContainer}>
          <Text style={styles.brandTitle} numberOfLines={1}>
            AdminPortal
          </Text>
          <Text style={styles.brandSubtitle} numberOfLines={1}>
            Cohen International School
          </Text>
        </View>
      </View>

      {/* MENU */}
      <View style={styles.menuWrapper}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.menuContainer}>
          <Text style={styles.sectionTitle}>MANAGEMENT</Text>

          <TouchableOpacity
            style={styles.drawerItem}
            activeOpacity={0.7}
            onPress={() => navigateTo("MainTabs")}
          >
            <Ionicons name="grid-outline" size={21} color={COLORS.textSecondary} />
            <Text style={styles.drawerItemText}>Dashboard</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.drawerItem}
            activeOpacity={0.7}
            onPress={() => navigateTo("TeacherManagement")}
          >
            <Ionicons name="people-outline" size={21} color={COLORS.textSecondary} />
            <Text style={styles.drawerItemText}>Teacher Management</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* FOOTER */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, SPACING.lg) },
        ]}
      >
        <TouchableOpacity
          style={styles.signOutButton}
          activeOpacity={0.7}
          onPress={handleSignOut}
        >
          <Ionicons name="log-out-outline" size={21} color={COLORS.danger} />
          <Text style={styles.signOutText}>Sign out</Text>
        </TouchableOpacity>

        <View style={styles.userContainer}>
          <View style={styles.userAvatar}>
            <Ionicons name="person" size={20} color={COLORS.white} />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName} numberOfLines={1}>
              {user?.name || "Administrator"}
            </Text>
            <Text style={styles.userRole} numberOfLines={1}>
              Super Admin
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <AdminDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: "front",
        swipeEnabled: false,
        overlayColor: "rgba(0,0,0,0.35)",
        drawerStyle: {
          width: "78%",
          backgroundColor: COLORS.white,
        },
      }}
    >
      <Drawer.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{
          title: "Dashboard",
        }}
      />
      <Drawer.Screen
        name="TeacherManagement"
        component={TeacherNavigator}
        options={{
          title: "Teacher Management",
        }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  drawerHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primaryTint,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.sm,
  },
  brandTextContainer: {
    flex: 1,
  },
  brandTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.dark,
  },
  brandSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    color: COLORS.textMuted,
  },
  menuWrapper: {
    flex: 1,
  },
  menuContainer: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    color: COLORS.textMuted,
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
    marginLeft: SPACING.sm,
    letterSpacing: 0.5,
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
  },
  drawerItemText: {
    marginLeft: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    color: COLORS.textPrimary,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  signOutText: {
    marginLeft: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.danger,
  },
  userContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  userAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.sm,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontFamily: TYPOGRAPHY.fontFamily.semiBold,
    color: COLORS.dark,
  },
  userRole: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    color: COLORS.textMuted,
  },
});
