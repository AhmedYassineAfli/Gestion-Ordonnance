import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert, Animated, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";
import { useAuthStore } from "../../store/authStore";
import { colors, spacing, typography, borderRadius, shadows } from "../../styles/theme";

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("patient");
  const [isLoading, setIsLoading] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleLogin = async () => {
    if (!email.trim()) {
      Alert.alert("Erreur", "Veuillez entrer votre email");
      return;
    }
    if (!password.trim()) {
      Alert.alert("Erreur", "Veuillez entrer votre mot de passe");
      return;
    }

    setIsLoading(true);

    // Simulate network delay for better UX
    setTimeout(async () => {
      let userId = `u_${selectedRole}_${Date.now()}`;
      let userName = selectedRole === "patient" ? email.split("@")[0] : "Pharmacie " + email.split("@")[0];

      if (selectedRole === "patient" && email.toLowerCase().trim() === "patient@slimen.com") {
        userId = "u_patient_demo";
        userName = "Sofien Patient";
      } else if (selectedRole === "pharmacien" && email.toLowerCase().trim() === "pharma@chbichib.com") {
        userId = "ph001";
        userName = "Pharmacie Centrale (Démo)";
      }

      const user = {
        id: userId,
        role: selectedRole,
        name: userName,
        email: email.toLowerCase().trim()
      };

      await login(user);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <LinearGradient
      colors={[colors.bgGradientStart, colors.bgGradientEnd]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

            <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>💊</Text>
              </View>
              <Text style={styles.title}>Ordonnances</Text>
              <Text style={styles.subtitle}>Votre santé, simplifiée.</Text>
            </Animated.View>

            <Card variant="glass" style={styles.formCard} delay={200}>
              <Text style={styles.sectionTitle}>Bienvenue</Text>
              <Text style={styles.sectionSubtitle}>Connectez-vous à votre espace</Text>

             
              <View style={styles.roleContainer}>
                <TouchableOpacity
                  style={[
                    styles.roleButton,
                    selectedRole === "patient" && styles.roleButtonActive
                  ]}
                  onPress={() => setSelectedRole("patient")}
                  activeOpacity={0.8}
                >
                  <Text style={styles.roleIcon}>👤</Text>
                  <Text style={[
                    styles.roleText,
                    selectedRole === "patient" && styles.roleTextActive
                  ]}>
                    Patient
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.roleButton,
                    selectedRole === "pharmacien" && styles.roleButtonActive
                  ]}
                  onPress={() => setSelectedRole("pharmacien")}
                  activeOpacity={0.8}
                >
                  <Text style={styles.roleIcon}>🏥</Text>
                  <Text style={[
                    styles.roleText,
                    selectedRole === "pharmacien" && styles.roleTextActive
                  ]}>
                    Pharmacien
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.inputs}>
                <Input
                  label="Email"
                  placeholder="exemple@email.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  iconLeft={<Text>✉️</Text>}
                />

                <Input
                  label="Mot de passe"
                  placeholder="••••••••"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  iconLeft={<Text>🔒</Text>}
                />
              </View>

              <Button
                title="Se connecter"
                onPress={handleLogin}
                loading={isLoading}
                size="large"
                style={styles.loginButton}
              />

              
            </Card>

            <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
              <Text style={styles.footerText}>Pas encore de compte ? </Text>
              <TouchableOpacity>
                <Text style={styles.footerLink}>S'inscrire</Text>
              </TouchableOpacity>
            </Animated.View>

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: spacing.l,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: colors.surface,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.m,
    ...shadows.medium,
    transform: [{ rotate: "-5deg" }],
  },
  icon: {
    fontSize: 40,
  },
  title: {
    ...typography.h1,
    color: colors.primaryDark,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  formCard: {
    padding: spacing.l,
    marginBottom: spacing.l,
  },
  sectionTitle: {
    ...typography.h2,
    color: colors.text,
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: spacing.xl,
  },
  roleContainer: {
    flexDirection: "row",
    gap: spacing.m,
    marginBottom: spacing.l,
  },
  roleButton: {
    flex: 1,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.s,
    borderRadius: borderRadius.m,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  roleButtonActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryBg,
    ...shadows.small,
  },
  roleIcon: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  roleText: {
    ...typography.body,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  roleTextActive: {
    color: colors.primaryDark,
    fontWeight: "700",
  },
  inputs: {
    marginBottom: spacing.m,
  },
  loginButton: {
    marginTop: spacing.s,
  },
  forgotPassword: {
    alignItems: "center",
    marginTop: spacing.m,
  },
  forgotPasswordText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: spacing.l,
  },
  footerText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  footerLink: {
    ...typography.body,
    color: colors.primary,
    fontWeight: "700",
  },
});
