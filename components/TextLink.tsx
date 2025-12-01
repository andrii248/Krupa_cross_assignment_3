import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

type Props = {
  text: string;
  onPress: () => void;
};

export default function TextLink({ text, onPress }: Props) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.link}>{text}</Text>
    </TouchableOpacity>
  );
}

const LINK_COLOR = "#006BFF";

const styles = StyleSheet.create({
  link: {
    color: LINK_COLOR,
    fontSize: 14,
    fontWeight: "600",
  },
});
