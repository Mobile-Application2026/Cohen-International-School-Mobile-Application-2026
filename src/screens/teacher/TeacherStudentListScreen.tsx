import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS } from "../../theme/colors";

const TeacherStudentListScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student List</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.dark,
  },
});

export default TeacherStudentListScreen;

