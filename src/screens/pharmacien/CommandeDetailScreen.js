import React from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { useCommandeStore } from "../../store/commandeStore";
import { colors, spacing, typography } from "../../styles/theme";

export default function CommandeDetailScreen({ route }) {
  const { commande } = route.params;
  const updateStatus = useCommandeStore((state) => state.updateStatus);

  const changeStatus = async (status) => {
    await updateStatus(commande.id, status);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Commande #{commande.id}</Text>
          <Text style={styles.subtitle}>Patient: {commande.patientId}</Text>
        </View>

        <Card style={styles.section}>
          <Text style={styles.label}>Statut actuel</Text>
          <Text style={styles.value}>{commande.status.toUpperCase().replace('_', ' ')}</Text>
        </Card>

        <Card style={styles.section}>
          <Text style={styles.label}>Ordonnance liée</Text>
          <Text style={styles.value}>#{commande.ordonnanceId}</Text>
        </Card>

        <View style={styles.actions}>
          <Text style={styles.sectionTitle}>Changer le statut :</Text>

          <Button
            title="📥 Reçue"
            onPress={() => changeStatus("reçue")}
            variant="secondary"
          />

          <Button
            title="⚙️ En préparation"
            onPress={() => changeStatus("en_preparation")}
            variant="secondary"
          />

          <Button
            title="✅ Prête"
            onPress={() => changeStatus("prête")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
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
  subtitle: {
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
  actions: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.m,
  },
});
