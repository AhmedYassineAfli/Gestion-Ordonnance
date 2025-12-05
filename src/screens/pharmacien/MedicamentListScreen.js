import React, { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { useMedicamentStore } from "../../store/medicamentStore";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { colors, spacing, typography } from "../../styles/theme";

import { LinearGradient } from "expo-linear-gradient";

export default function MedicamentListScreen({ navigation }) {
  const { medicaments, loadMedicaments } = useMedicamentStore();

  useEffect(() => {
    loadMedicaments();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate("MedicamentForm", {
          mode: "edit",
          medicament: item
        })
      }
    >
      <Card style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{item.nom}</Text>
          <View style={[styles.badge, item.quantiteStock < 10 && styles.badgeLow]}>
            <Text style={[styles.badgeText, item.quantiteStock < 10 && styles.badgeTextLow]}>
              Stock: {item.quantiteStock}
            </Text>
          </View>
        </View>
        <Text style={styles.details}>{item.dosage} • {item.forme}</Text>
      </Card>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={[colors.bgGradientStart, colors.bgGradientEnd]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Stock Médicaments</Text>
          <Text style={styles.subtitle}>Gérez votre inventaire</Text>
        </View>

        <View style={styles.actionContainer}>
          <Button
            title="➕ Ajouter un médicament"
            onPress={() => navigation.navigate("MedicamentForm", { mode: "create" })}
          />
        </View>

        <FlatList
          data={medicaments}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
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
  header: {
    padding: spacing.l,
  },
  title: {
    ...typography.h1,
    color: colors.primaryDark,
  },
  subtitle: {
    ...typography.body,
    color: colors.textLight,
    marginTop: spacing.xs,
  },
  actionContainer: {
    padding: spacing.m,
  },
  list: {
    padding: spacing.m,
  },
  cardContent: {
    marginBottom: spacing.s,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.s,
  },
  cardTitle: {
    ...typography.h3,
    color: colors.text,
  },
  badge: {
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.s,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeLow: {
    backgroundColor: colors.error + '20',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.success,
  },
  badgeTextLow: {
    color: colors.error,
  },
  details: {
    ...typography.body,
    color: colors.textLight,
  },
});
