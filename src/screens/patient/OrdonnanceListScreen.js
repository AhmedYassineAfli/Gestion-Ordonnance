import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { getOrdonnances } from "../../api/ordonnanceService";
import { useAuthStore } from "../../store/authStore";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { colors, spacing, typography } from "../../styles/theme";

import { LinearGradient } from "expo-linear-gradient";

export default function OrdonnanceListScreen({ navigation }) {
  const [ordonnances, setOrdonnances] = useState([]);
  const [loading, setLoading] = useState(false);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getOrdonnances();
      console.log("All ordonnances:", data);
      console.log("Current user:", user);
      const mine = data.filter((o) => o.patientId === user.id);
      console.log("Filtered ordonnances:", mine);
      setOrdonnances(mine);
      setLoading(false);
    };
    load();
  }, [user]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => navigation.navigate("OrdonnanceDetail", { ordonnance: item })}
    >
      <Card style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Ordonnance #{item.id}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>En cours</Text>
          </View>
        </View>
        <Text style={styles.date}>📅 {item.date}</Text>
        <Text style={styles.details}>{item.medicaments.length} médicament(s)</Text>
      </Card>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={[colors.bgGradientStart, colors.bgGradientEnd]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.actionContainer}>
          <Button
            title="📦 Voir mes commandes"
            onPress={() => navigation.navigate("PatientCommandeList")}
            variant="secondary"
          />
        </View>

        {loading ? (
          <Text style={styles.loading}>Chargement...</Text>
        ) : ordonnances.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyTitle}>Aucune ordonnance</Text>
            <Text style={styles.emptyText}>
              Vous n'avez pas encore d'ordonnances médicales.
            </Text>
          </View>
        ) : (
          <FlatList
            data={ordonnances}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />
        )}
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
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.s,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primaryDark,
  },
  date: {
    ...typography.body,
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  details: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: "600",
  },
  loading: {
    textAlign: "center",
    marginTop: spacing.xl,
    color: colors.textLight,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
    marginTop: spacing.xxxl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.l,
  },
  emptyTitle: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.s,
    textAlign: "center",
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: "center",
    lineHeight: 24,
  },
});
