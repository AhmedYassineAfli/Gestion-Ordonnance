import React from "react";
import { View, Text, StyleSheet, Image, SafeAreaView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Button from "../../components/common/Button";
import { useAuthStore } from "../../store/authStore";
import { colors, spacing, typography } from "../../styles/theme";

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);

  const demoPatient = {
    id: "u_patient_demo",
    role: "patient",
    name: "Jean Patient",
    email: "patient@example.com"
  };

  const demoPharmacien = {
    id: "u_pharmacien_demo",
    role: "pharmacien",
    name: "Pharmacie Démo",
    email: "pharma@example.com"
  };

  return (
    <LinearGradient
      colors={[colors.background, "#E0F2FE"]}
      style={styles.container}
    >
      <SafeAreaView style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>💊</Text>
          </View>
          <Text style={styles.title}>Ordonnances</Text>
          <Text style={styles.subtitle}>Votre santé, simplifiée.</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.sectionTitle}>Continuer en tant que :</Text>

          <Button
            title="👤 Patient"
            onPress={() => login(demoPatient)}
          />

          <Button
            title="🏥 Pharmacien"
            onPress={() => login(demoPharmacien)}
            variant="secondary"
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.l,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xxl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: colors.surface,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.m,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    ...typography.h1,
    color: colors.primaryDark,
    marginBottom: spacing.s,
  },
  subtitle: {
    ...typography.body,
    color: colors.textLight,
  },
  form: {
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: spacing.l,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.white,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.m,
    textAlign: "center",
    color: colors.text,
  },
});
