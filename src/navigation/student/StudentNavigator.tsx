import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import StudentDashboardScreen from "../../screens/student/StudentDashboardScreen";
import Header from "../../components/Header/Header";
import { StudentStackParamList } from "../types";

const Stack = createNativeStackNavigator<StudentStackParamList>();

const StudentNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        header: () => <Header title="Student Portal" isHome={true} />,
      }}
    >
      <Stack.Screen
        name="StudentDashboard"
        component={StudentDashboardScreen}
        options={{ title: "Dashboard" }}
      />
    </Stack.Navigator>
  );
};

export default StudentNavigator;

