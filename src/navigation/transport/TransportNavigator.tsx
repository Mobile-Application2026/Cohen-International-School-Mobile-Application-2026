import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TransportDashboardScreen from "../../screens/transport/TransportDashboardScreen";
import Header from "../../components/Header/Header";
import { TransportStackParamList } from "../types";

const Stack = createNativeStackNavigator<TransportStackParamList>();

const TransportNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        header: () => <Header title="Transport Portal" isHome={true} />,
      }}
    >
      <Stack.Screen
        name="TransportDashboard"
        component={TransportDashboardScreen}
        options={{ title: "Dashboard" }}
      />
    </Stack.Navigator>
  );
};

export default TransportNavigator;

