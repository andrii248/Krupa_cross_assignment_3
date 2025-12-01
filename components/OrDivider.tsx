import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function OrDivider() {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.text}>Or continue with</Text>
      <View style={styles.line} />
    </View>
  );
}

const LINE_COLOR = "#E0E0E0";
const TEXT_COLOR = "#999999";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 32,
    marginBottom: 8,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: LINE_COLOR,
  },
  text: {
    marginHorizontal: 12,
    color: TEXT_COLOR,
    fontSize: 13,
  },
});
