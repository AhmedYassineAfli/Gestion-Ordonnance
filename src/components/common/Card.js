import React from "react";
import { View, StyleSheet } from "react-native";
import { colors, shadows, borderRadius, spacing } from "../../styles/theme";

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.l,
    padding: spacing.m,
    marginVertical: spacing.s,
    ...shadows.medium,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.6)", // Subtle border for glass effect hint
  },
});
