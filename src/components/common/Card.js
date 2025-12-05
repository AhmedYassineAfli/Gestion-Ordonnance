import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, TouchableOpacity, Platform } from "react-native";
import { colors, shadows, borderRadius, spacing } from "../../styles/theme";

export default function Card({
  children,
  style,
  variant = "elevated", // elevated, outlined, flat, glass
  onPress,
  delay = 0
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay]);

  const getVariantStyle = () => {
    switch (variant) {
      case "outlined":
        return styles.outlined;
      case "flat":
        return styles.flat;
      case "glass":
        return styles.glass;
      case "elevated":
      default:
        return styles.elevated;
    }
  };

  const Container = onPress ? TouchableOpacity : View;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
        style,
      ]}
    >
      <Container
        style={[styles.card, getVariantStyle()]}
        onPress={onPress}
        activeOpacity={onPress ? 0.7 : 1}
      >
        {children}
      </Container>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.s,
  },
  card: {
    borderRadius: borderRadius.l,
    padding: spacing.m,
    overflow: "hidden",
  },
  elevated: {
    backgroundColor: colors.surface,
    ...shadows.medium,
  },
  outlined: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  flat: {
    backgroundColor: colors.surfaceHighlight,
  },
  glass: {
    backgroundColor: colors.glass,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.small,
  },
});
