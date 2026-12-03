import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { useAuth } from "../context/AuthContext";
import { ParentProvider } from "../context/ParentContext";

import AdminDrawerNavigator from "./admin/AdminDrawerNavigator";
import ParentStackNavigator from "./Parent/ParentStackNavigator";
import TeacherStackNavigator from "./teacher/TeacherStackNavigator";
import StudentNavigator from "./student/StudentNavigator";
import TransportNavigator from "./transport/TransportNavigator";
import UnauthorizedScreen from "../screens/common/UnauthorizedScreen";

const Stack = createNativeStackNavigator();

export default function MainNavigator() {
  const { userRole } = useAuth();

  // =====================================================
  // ROLE-BASED CONDITIONAL ROUTING
  // Modules are completely isolated. Users cannot navigate
  // to screens belonging to unauthorized roles.
  // =====================================================

  switch (userRole) {
    case "parent":
      return (
        <ParentProvider>
          <ParentStackNavigator />
        </ParentProvider>
      );

    case "admin":
      return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="AdminDrawer" component={AdminDrawerNavigator} />
        </Stack.Navigator>
      );

    case "teacher":
      return <TeacherStackNavigator />;

    case "student":
      return <StudentNavigator />;

    case "transport":
      return <TransportNavigator />;

    default:
      // Unknown or unsupported role
      return <UnauthorizedScreen />;
  }
}
