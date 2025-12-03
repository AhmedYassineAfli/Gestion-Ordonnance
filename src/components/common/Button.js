import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, shadows, borderRadius, spacing, typography } from "../../styles/theme";

export default function Button({ title, onPress, style, variant = "primary" }) {
  const isPrimary = variant === "primary";

  const content = (
    <View style={[styles.content, style]}>
      <Text style={[styles.text, !isPrimary && styles.textSecondary]}>{title}</Text>
    </View>
  );

  if (isPrimary) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.container, shadows.small]}>
        <LinearGradient
          colors={[colors.gradientStart, colors.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, styles.secondaryContainer, style]}>
      {content}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.m,
    marginVertical: spacing.s,
    overflow: "hidden",
  },
  secondaryContainer: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  gradient: {
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.l,
    alignItems: "center",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    ...typography.button,
    color: colors.surface,
  },
  textSecondary: {
    color: colors.primary,
  },
});
