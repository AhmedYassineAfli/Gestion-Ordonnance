export const colors = {
  // Primary Palette - Modern Medical Teal
  primary: "#0D9488", // Teal 600
  primaryLight: "#5EEAD4", // Teal 300
  primaryDark: "#115E59", // Teal 800
  primaryBg: "#F0FDFA", // Teal 50

  // Secondary Palette - Trust Blue
  secondary: "#3B82F6", // Blue 500
  secondaryLight: "#93C5FD", // Blue 300
  secondaryDark: "#1E40AF", // Blue 800
  secondaryBg: "#EFF6FF", // Blue 50

  // Accent Palette
  accent: "#F43F5E", // Rose 500
  accentLight: "#FDA4AF", // Rose 300
  accentBg: "#FFF1F2", // Rose 50

  // Neutrals & Glassmorphism
  background: "#F8FAFC", // Slate 50 - Main background
  surface: "#FFFFFF",
  surfaceHighlight: "#F1F5F9", // Slate 100
  glass: "rgba(255, 255, 255, 0.9)",
  glassBorder: "rgba(255, 255, 255, 0.6)",
  overlay: "rgba(15, 23, 42, 0.6)", // Slate 900 with opacity

  // Text Colors
  text: "#0F172A", // Slate 900
  textSecondary: "#475569", // Slate 600
  textTertiary: "#94A3B8", // Slate 400
  textInverted: "#FFFFFF",

  // Borders
  border: "#E2E8F0", // Slate 200
  borderLight: "#F1F5F9", // Slate 100
  borderDark: "#CBD5E1", // Slate 300

  // Semantic Status Colors
  success: "#10B981", // Emerald 500
  successBg: "#ECFDF5", // Emerald 50
  warning: "#F59E0B", // Amber 500
  warningBg: "#FFFBEB", // Amber 50
  error: "#EF4444", // Red 500
  errorBg: "#FEF2F2", // Red 50
  info: "#3B82F6", // Blue 500
  infoBg: "#EFF6FF", // Blue 50

  // Gradients
  gradientStart: "#0D9488",
  gradientEnd: "#2DD4BF", // Teal 400
  bgGradientStart: "#F0FDFA", // Teal 50
  bgGradientEnd: "#F8FAFC", // Slate 50
};

export const spacing = {
  xxs: 2,
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const borderRadius = {
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  round: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: -1,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.text,
    letterSpacing: -0.25,
    lineHeight: 28,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "500",
    color: colors.textSecondary,
    lineHeight: 26,
  },
  body: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    color: colors.textTertiary,
    lineHeight: 16,
    fontWeight: "500",
  },
  button: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textInverted,
    letterSpacing: 0.5,
  },
};

export const shadows = {
  none: {
    elevation: 0,
    shadowOpacity: 0,
  },
  small: {
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  large: {
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  xl: {
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15,
    shadowRadius: 40,
    elevation: 16,
  },
};

export const layout = {
  maxWidth: 1200,
  headerHeight: 60,
  bottomTabHeight: 70,
};
