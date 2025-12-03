import React from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from "react-native";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { colors, spacing, typography } from "../../styles/theme";

export default function OrdonnanceDetailScreen({ route, navigation }) {
  const { ordonnance } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Ordonnance #{ordonnance.id}</Text>
          <Text style={styles.date}>📅 {ordonnance.date}</Text>
        </View>

        <Text style={styles.sectionTitle}>Médicaments prescrits</Text>

        {ordonnance.medicaments.map((m) => (
          <Card key={m.idMedicament} style={styles.medCard}>
            <View style={styles.medHeader}>
              <Text style={styles.medName}>💊 ID: {m.idMedicament}</Text>
            </View>
            <View style={styles.medDetails}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Quantité:</Text>
                <Text style={styles.detailValue}>{m.quantiteParJour}/jour</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Durée:</Text>
                <Text style={styles.detailValue}>{m.duree} jours</Text>
              </View>
            </View>
          </Card>
        ))}

        <View style={styles.footer}>
          <Button
            title="✨ Transformer en commande"
            onPress={() =>
              navigation.navigate("CommandeCreate", { ordonnance })
            }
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
  date: {
    ...typography.body,
    color: colors.textLight,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.m,
  },
  medCard: {
    marginBottom: spacing.m,
  },
  medHeader: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: spacing.s,
    marginBottom: spacing.s,
  },
  medName: {
    ...typography.h3,
    fontSize: 18,
    color: colors.primary,
  },
  medDetails: {
    gap: spacing.s,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  detailLabel: {
    ...typography.body,
    color: colors.textLight,
  },
  detailValue: {
    ...typography.body,
    fontWeight: "600",
    color: colors.text,
  },
  footer: {
    marginTop: spacing.xl,
  }
});
