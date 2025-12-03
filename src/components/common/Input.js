import React from "react";
import { TextInput, StyleSheet, View, Text } from "react-native";
import { colors, spacing, borderRadius, typography } from "../../styles/theme";

export default function Input({ label, value, onChangeText, placeholder, secureTextEntry }) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textLight}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.m,
  },
  label: {
    ...typography.caption,
    marginBottom: spacing.xs,
    marginLeft: spacing.xs,
    fontWeight: "600",
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.m,
    padding: spacing.m,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
