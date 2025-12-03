export const colors = {
  // Primary Palette - Deep Teal & Medical Blue
  primary: "#0F766E", // Deep Teal
  primaryLight: "#2DD4BF", // Soft Teal
  primaryDark: "#134E4A", // Darker Teal for contrast

  // Secondary Palette
  secondary: "#0EA5E9", // Sky Blue
  secondaryLight: "#7DD3FC",
  accent: "#F43F5E", // Rose for alerts/actions

  // Neutrals
  background: "#F8FAFC", // Very light blue-grey
  surface: "#FFFFFF",
  text: "#1E293B", // Slate 800
  textLight: "#64748B", // Slate 500
  border: "#E2E8F0", // Slate 200

  // Status
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",

  // Gradients (for reference in components)
  gradientStart: "#0F766E",
  gradientEnd: "#0EA5E9",
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  s: 8,
  m: 12,
  l: 16,
  xl: 24,
  round: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: "700",
    color: colors.text,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 24,
    fontWeight: "600",
    color: colors.text,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.text,
  },
  body: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    color: colors.textLight,
  },
  button: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.surface,
  },
};

export const shadows = {
  small: {
    shadowColor: "#0F766E",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: "#0F766E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: "#0F766E",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
};
