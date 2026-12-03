import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import TeacherDrawerNavigator from "./TeacherDrawerNavigator";
import TeacherNotificationsScreen from "../../screens/teacher/TeacherNotificationsScreen";
import NewLessonPlanScreen from "../../screens/teacher/lessons/NewLessonPlanScreen";
import ApplyLeaveScreen from "../../screens/teacher/leaves/ApplyLeaveScreen";
import TeacherEditProfileScreen from "../../screens/teacher/profile/TeacherEditProfileScreen";
import Header from "../../components/Header/Header";
import { TeacherStackParamList } from "../types";

const Stack = createNativeStackNavigator<TeacherStackParamList>();

const TeacherStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="TeacherDrawer"
        component={TeacherDrawerNavigator}
      />
      <Stack.Screen
        name="TeacherNotifications"
        component={TeacherNotificationsScreen}
        options={{
          headerShown: true,
          header: () => <Header title="Notifications" />,
        }}
      />
      <Stack.Screen
        name="NewLessonPlan"
        component={NewLessonPlanScreen}
        options={{
          headerShown: true,
          header: () => <Header title="New Lesson Plan" />,
        }}
      />
      <Stack.Screen
        name="ApplyLeave"
        component={ApplyLeaveScreen}
        options={{
          headerShown: true,
          header: () => <Header title="Apply for Leave" />,
        }}
      />
      <Stack.Screen
        name="TeacherEditProfile"
        component={TeacherEditProfileScreen}
        options={{
          headerShown: true,
          header: () => <Header title="Edit Profile" />,
        }}
      />
    </Stack.Navigator>
  );
};

export default TeacherStackNavigator;

