import { NavigatorScreenParams } from "@react-navigation/native";

// =============================================================
// AUTH STACK
// =============================================================

export type AuthStackParamList = {
  Login: undefined;
  SignIn: undefined;
  ForgotPassword: undefined;
};

// =============================================================
// PARENT MODULE
// =============================================================

export type ParentTabParamList = {
  Home: undefined;
  Childs: undefined;
  Attendance: undefined;
  Fees: undefined;
};

export type ParentDrawerParamList = {
  ParentMainTabs: NavigatorScreenParams<ParentTabParamList> | undefined;
  Timetable: undefined;
  ReportCards: undefined;
  FeeGateway: undefined;
  BusTracking: undefined;
  HostelMess: undefined;
  MyProfile: undefined;
  EditProfile: undefined;
  TeacherMessages: undefined;
};

export type ParentStackParamList = {
  ParentDrawer: NavigatorScreenParams<ParentDrawerParamList> | undefined;
  Notifications: undefined;
};

// =============================================================
// ADMIN MODULE
// =============================================================

export type AdminTabParamList = {
  Dashboard: undefined;
  Students: undefined;
  Academics: undefined;
  Profile: undefined;
};

export type AdminDrawerParamList = {
  MainTabs: NavigatorScreenParams<AdminTabParamList> | undefined;
  TeacherManagement: undefined;
};

export type AdminStackParamList = {
  AdminDrawer: NavigatorScreenParams<AdminDrawerParamList> | undefined;
};

// =============================================================
// TEACHER MODULE
// =============================================================

export type TeacherTabParamList = {
  Home: undefined;
  Lessons: undefined;
  Punch: undefined;
  Leaves: undefined;
  Profile: undefined;
};

export type TeacherDrawerParamList = {
  TeacherMainTabs: NavigatorScreenParams<TeacherTabParamList> | undefined;
  StudentAttendance: undefined;
  CircularsNotices: undefined;
};

export type TeacherStackParamList = {
  TeacherDrawer: NavigatorScreenParams<TeacherDrawerParamList> | undefined;
  TeacherNotifications: undefined;
  NewLessonPlan: undefined;
  ApplyLeave: undefined;
  TeacherEditProfile: undefined;
};

// =============================================================
// STUDENT MODULE
// =============================================================

export type StudentStackParamList = {
  StudentDashboard: undefined;
};

// =============================================================
// TRANSPORT MODULE
// =============================================================

export type TransportStackParamList = {
  TransportDashboard: undefined;
};

// =============================================================
// ROOT STACK
// =============================================================

export type RootStackParamList = {
  Splash: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  Main: undefined;
};

