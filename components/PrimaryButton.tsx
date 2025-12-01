import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
};

export default function PrimaryButton({ title, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const BUTTON_COLOR = "#006BFF";
const TEXT_COLOR = "#FFFFFF";

const styles = StyleSheet.create({
  button: {
    backgroundColor: BUTTON_COLOR,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  text: {
    color: TEXT_COLOR,
    fontSize: 16,
    fontWeight: "600",
  },
});
