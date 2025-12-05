import React, { useRef } from "react";
import { TouchableOpacity, Text, StyleSheet, View, ActivityIndicator, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors, shadows, borderRadius, spacing, typography } from "../../styles/theme";

export default function Button({
  title,
  onPress,
  style,
  variant = "primary", // primary, secondary, outline, ghost, danger
  size = "medium", // small, medium, large
  disabled,
  loading,
  iconLeft,
  iconRight
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const getContainerStyle = () => {
    switch (variant) {
      case "secondary":
        return styles.secondaryContainer;
      case "outline":
        return styles.outlineContainer;
      case "ghost":
        return styles.ghostContainer;
      case "danger":
        return styles.dangerContainer;
      case "primary":
      default:
        return styles.primaryContainer;
    }
  };

  const getTextStyle = () => {
    if (disabled) return styles.textDisabled;
    switch (variant) {
      case "secondary":
        return styles.textSecondary;
      case "outline":
        return styles.textOutline;
      case "ghost":
        return styles.textGhost;
      case "danger":
        return styles.textDanger;
      case "primary":
      default:
        return styles.textPrimary;
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case "small":
        return styles.sizeSmall;
      case "large":
        return styles.sizeLarge;
      case "medium":
      default:
        return styles.sizeMedium;
    }
  };

  const content = (
    <View style={styles.contentRow}>
      {loading ? (
        <ActivityIndicator color={variant === "outline" || variant === "ghost" ? colors.primary : colors.surface} />
      ) : (
        <>
          {iconLeft && <View style={styles.iconLeft}>{iconLeft}</View>}
          <Text style={[styles.text, getTextStyle(), size === "small" && styles.textSmall]}>
            {title}
          </Text>
          {iconRight && <View style={styles.iconRight}>{iconRight}</View>}
        </>
      )}
    </View>
  );

  if (variant === "primary" && !disabled && !loading) {
    return (
      <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
        <TouchableOpacity
          onPress={onPress}
          activeOpacity={0.9}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[styles.container, styles.primaryContainer, getSizeStyle(), shadows.small]}
        >
          <LinearGradient
            colors={[colors.gradientStart, colors.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
          >
            {content}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.container,
          getContainerStyle(),
          getSizeStyle(),
          disabled && styles.disabledContainer
        ]}
      >
        {content}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.m,
    marginVertical: spacing.s,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  gradient: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  contentRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  // Variants
  primaryContainer: {
    // Background handled by gradient
  },
  secondaryContainer: {
    backgroundColor: colors.secondaryBg,
    borderWidth: 1,
    borderColor: colors.secondaryLight,
  },
  outlineContainer: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ghostContainer: {
    backgroundColor: "transparent",
  },
  dangerContainer: {
    backgroundColor: colors.error,
  },
  disabledContainer: {
    backgroundColor: colors.border,
    borderColor: colors.border,
  },

  // Sizes
  sizeSmall: {
    height: 36,
    paddingHorizontal: spacing.m,
  },
  sizeMedium: {
    height: 48,
    paddingHorizontal: spacing.l,
  },
  sizeLarge: {
    height: 56,
    paddingHorizontal: spacing.xl,
  },

  // Text Styles
  text: {
    ...typography.button,
    textAlign: "center",
  },
  textSmall: {
    fontSize: 14,
  },
  textPrimary: {
    color: colors.textInverted,
  },
  textSecondary: {
    color: colors.secondary,
  },
  textOutline: {
    color: colors.primary,
  },
  textGhost: {
    color: colors.primary,
  },
  textDanger: {
    color: colors.textInverted,
  },
  textDisabled: {
    color: colors.textTertiary,
  },

  // Icons
  iconLeft: {
    marginRight: spacing.s,
  },
  iconRight: {
    marginLeft: spacing.s,
  },
});
