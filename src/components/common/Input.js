import React, { useState } from "react";
import { TextInput, StyleSheet, View, Text } from "react-native";
import { colors, spacing, borderRadius, typography, shadows } from "../../styles/theme";

export default function Input({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  autoCapitalize,
  error,
  style
}) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
          error && styles.inputContainerError
        ]}
      >
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textLight}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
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
    fontWeight: "700",
    color: colors.primaryDark,
  },
  inputContainer: {
    backgroundColor: "#F8FAFC", // Slate 50 - slightly gray to stand out
    borderRadius: borderRadius.m,
    borderWidth: 1.5,
    borderColor: "#CBD5E1", // Slate 300 - darker border for visibility
    ...shadows.small,
  },
  inputContainerFocused: {
    backgroundColor: "#FFFFFF",
    borderColor: colors.primary,
    borderWidth: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  inputContainerError: {
    backgroundColor: "#FEF2F2", // Red 50
    borderColor: colors.error,
  },
  input: {
    padding: spacing.m,
    fontSize: 16,
    color: colors.text,
    fontWeight: "500",
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: spacing.xs,
    marginLeft: spacing.xs,
  },
});
