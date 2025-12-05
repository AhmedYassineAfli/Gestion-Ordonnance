import React from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import Card from "../../components/common/Card";
import { colors, spacing, typography } from "../../styles/theme";

import { LinearGradient } from "expo-linear-gradient";

export default function CommandeDetailScreen({ route }) {
  const { commande } = route.params;

  return (
    <LinearGradient colors={[colors.bgGradientStart, colors.bgGradientEnd]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Commande #{commande.id}</Text>
            <Text style={styles.date}>📅 {commande.dateCreation}</Text>
          </View>

          <Card style={styles.section}>
            <Text style={styles.label}>Statut</Text>
            <Text style={styles.value}>{commande.status.toUpperCase().replace('_', ' ')}</Text>
          </Card>

          <Card style={styles.section}>
            <Text style={styles.label}>Ordonnance liée</Text>
            <Text style={styles.value}>#{commande.ordonnanceId}</Text>
          </Card>

          {commande.adresseLivraison && (
            <Card style={styles.section}>
              <Text style={styles.label}>Adresse de livraison</Text>
              <Text style={styles.value}>{commande.adresseLivraison}</Text>
            </Card>
          )}

          {commande.remarques && (
            <Card style={styles.section}>
              <Text style={styles.label}>Remarques</Text>
              <Text style={styles.value}>{commande.remarques}</Text>
            </Card>
          )}
        </ScrollView>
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
  content: {
    padding: spacing.l,
  },
  header: {
    marginBottom: spacing.l,
  },
  title: {
    ...typography.h1,
    color: colors.primaryDark,
    marginBottom: spacing.xs,
  },
  date: {
    ...typography.body,
    color: colors.textLight,
  },
  section: {
    marginBottom: spacing.m,
  },
  label: {
    ...typography.caption,
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  value: {
    ...typography.body,
    color: colors.text,
    fontWeight: "500",
  },
});
