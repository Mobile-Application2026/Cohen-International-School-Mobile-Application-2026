
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import {
  createBottomTabNavigator,
  BottomTabBarProps,
} from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import Header from "../../components/Header/Header";
import TeacherHomeScreen from "../../screens/teacher/Home/TeacherHomeScreen";
import LessonPlannerScreen from "../../screens/teacher/lessons/LessonPlannerScreen";
import PunchScreen from "../../screens/teacher/punch/PunchScreen";
import LeaveManagementScreen from "../../screens/teacher/leaves/LeaveManagementScreen";
import TeacherProfileScreen from "../../screens/teacher/profile/TeacherProfileScreen";

import { COLORS, TYPOGRAPHY } from "../../theme";
import { TeacherTabParamList } from "../types";

// ---- Compact tab bar constants --------------------------------
const BAR_H = 56;
const CORNER_R = 20;
const NOTCH_W = 42;
const NOTCH_D = 32;
const BTN = 50;
const BTN_TOP = -20;
const INACTIVE = "rgba(255,255,255,0.6)";

type IconName = keyof typeof Ionicons.glyphMap;

const getIconName = (
  routeName: string,
  focused: boolean
): IconName => {
  switch (routeName) {
    case "Home":
      return focused ? "home" : "home-outline";
    case "Lessons":
      return focused ? "book" : "book-outline";
    case "Punch":
      return focused ? "finger-print" : "finger-print-outline";
    case "Leaves":
      return focused ? "calendar" : "calendar-outline";
    case "Profile":
      return focused ? "person" : "person-outline";
    default:
      return "ellipse-outline";
  }
};

// ---- Custom tab bar -------------------------------------------
const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const bottomInset = insets.bottom > 0 ? insets.bottom : 6;
  const totalH = BAR_H + bottomInset;
  const cx = width / 2;

  const labelSize = width < 360 ? 8 : 9;
  const iconSize = width < 360 ? 18 : 19;

  const d = [
    `M0 ${CORNER_R}`,
    `Q0 0 ${CORNER_R} 0`,
    `L${cx - NOTCH_W} 0`,
    `C${cx - NOTCH_W * 0.45} 0 ${cx - NOTCH_W * 0.55} ${NOTCH_D} ${cx} ${NOTCH_D}`,
    `C${cx + NOTCH_W * 0.55} ${NOTCH_D} ${cx + NOTCH_W * 0.45} 0 ${cx + NOTCH_W} 0`,
    `L${width - CORNER_R} 0`,
    `Q${width} 0 ${width} ${CORNER_R}`,
    `L${width} ${totalH}`,
    `L0 ${totalH}`,
    `Z`,
  ].join(" ");

  const centerIndex = Math.floor(state.routes.length / 2);

  const onPress = (
    routeKey: string,
    routeName: string,
    focused: boolean
  ) => {
    const event = navigation.emit({
      type: "tabPress",
      target: routeKey,
      canPreventDefault: true,
    });

    if (!focused && !event.defaultPrevented) {
      navigation.navigate(routeName as never);
    }
  };

  const onLongPress = (routeKey: string) => {
    navigation.emit({
      type: "tabLongPress",
      target: routeKey,
    });
  };

  const getLabel = (key: string, name: string) => {
    const { options } = descriptors[key];

    return typeof options.tabBarLabel === "string"
      ? options.tabBarLabel
      : options.title ?? name;
  };

  const renderSideItem = (index: number) => {
    const route = state.routes[index];
    const focused = state.index === index;
    const label = getLabel(route.key, route.name);
    const color = focused ? COLORS.white : INACTIVE;

    return (
      <TouchableOpacity
        key={route.key}
        accessibilityRole="button"
        accessibilityState={focused ? { selected: true } : {}}
        accessibilityLabel={label}
        activeOpacity={0.8}
        onPress={() =>
          onPress(route.key, route.name, focused)
        }
        onLongPress={() => onLongPress(route.key)}
        style={styles.sideItem}
      >
        <Ionicons
          name={getIconName(route.name, focused)}
          size={iconSize}
          color={color}
        />

        <View style={styles.labelContainer}>
          <Text
            numberOfLines={1}
            style={[
              styles.tabLabel,
              {
                fontSize: labelSize,
                color,
                fontFamily: focused
                  ? TYPOGRAPHY.fontFamily.semiBold
                  : TYPOGRAPHY.fontFamily.medium,
              },
            ]}
          >
            {label}
          </Text>

          {focused ? <View style={styles.activeDot} /> : null}
        </View>
      </TouchableOpacity>
    );
  };

  const centerRoute = state.routes[centerIndex];
  const centerFocused = state.index === centerIndex;
  const centerLabel = getLabel(
    centerRoute.key,
    centerRoute.name
  );

  return (
    <View
      style={{
        height: totalH,
        backgroundColor: "transparent",
      }}
    >
      {/* Curved background */}
      <Svg
        width={width}
        height={totalH}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      >
        <Path d={d} fill={COLORS.dark} />
      </Svg>

      {/* Tab items */}
      <View style={[styles.row, { height: BAR_H }]}>
        <View style={styles.side}>
          {state.routes
            .slice(0, centerIndex)
            .map((_, i) => renderSideItem(i))}
        </View>

        {/* Center floating button */}
        <View
          style={{
            width: NOTCH_W * 2,
            height: BAR_H,
          }}
        >
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={
              centerFocused ? { selected: true } : {}
            }
            accessibilityLabel={centerLabel}
            activeOpacity={0.85}
            onPress={() =>
              onPress(
                centerRoute.key,
                centerRoute.name,
                centerFocused
              )
            }
            onLongPress={() =>
              onLongPress(centerRoute.key)
            }
            style={styles.centerBtn}
          >
            <Ionicons
              name={getIconName(
                centerRoute.name,
                centerFocused
              )}
              size={22}
              color={COLORS.dark}
            />
          </TouchableOpacity>

          <Text
            numberOfLines={1}
            style={[
              styles.tabLabel,
              styles.centerLabel,
              {
                fontSize: labelSize,
                color: centerFocused
                  ? COLORS.white
                  : INACTIVE,
                fontFamily: centerFocused
                  ? TYPOGRAPHY.fontFamily.semiBold
                  : TYPOGRAPHY.fontFamily.medium,
              },
            ]}
          >
            {centerLabel}
          </Text>
        </View>

        <View style={styles.side}>
          {state.routes
            .slice(centerIndex + 1)
            .map((_, i) =>
              renderSideItem(centerIndex + 1 + i)
            )}
        </View>
      </View>
    </View>
  );
};

// ---- Styles --------------------------------------------------
const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  side: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  sideItem: {
    flex: 1,
    height: BAR_H,
    alignItems: "center",
    justifyContent: "center",
  },

  labelContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  tabLabel: {
    fontSize: 9,
    marginTop: 1,
    textAlign: "center",
  },

  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    marginTop: 2,
  },

  centerBtn: {
    position: "absolute",
    top: BTN_TOP,
    left: NOTCH_W - BTN / 2,
    width: BTN,
    height: BTN,
    borderRadius: BTN / 2,
    backgroundColor: COLORS.white,
    borderWidth: 4,
    borderColor: "rgba(255,255,255,0.35)",
    alignItems: "center",
    justifyContent: "center",
    elevation: 7,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    zIndex: 10,
  },

  centerLabel: {
    position: "absolute",
    top: NOTCH_D + 3,
    left: 0,
    right: 0,
  },
});

// ---- Navigator ----------------------------------------------
const Tab =
  createBottomTabNavigator<TeacherTabParamList>();

const TeacherTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={({ route }) => ({
        header: () => (
          <Header
            title={
              route.name === "Home"
                ? "Faculty Portal"
                : route.name === "Lessons"
                  ? "Lesson Planner"
                  : route.name === "Punch"
                    ? "Staff Attendance"
                    : route.name === "Leaves"
                      ? "Leave Management"
                      : "My Profile"
            }
            isHome={route.name === "Home"}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={TeacherHomeScreen}
        options={{ title: "Home" }}
      />

      <Tab.Screen
        name="Lessons"
        component={LessonPlannerScreen}
        options={{ title: "Lessons" }}
      />

      <Tab.Screen
        name="Punch"
        component={PunchScreen}
        options={{ title: "Punch" }}
      />

      <Tab.Screen
        name="Leaves"
        component={LeaveManagementScreen}
        options={{ title: "Leaves" }}
      />

      <Tab.Screen
        name="Profile"
        component={TeacherProfileScreen}
        options={{ title: "Profile" }}
      />
    </Tab.Navigator>
  );
};

export default TeacherTabNavigator;
