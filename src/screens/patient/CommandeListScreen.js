import React, { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { useCommandeStore } from "../../store/commandeStore";
import { useAuthStore } from "../../store/authStore";
import Card from "../../components/common/Card";
import { colors, spacing, typography } from "../../styles/theme";

import { LinearGradient } from "expo-linear-gradient";

export default function CommandeListScreen({ navigation }) {
  const { commandes, loadCommandes, loading } = useCommandeStore();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    loadCommandes();
  }, []);

  const mine = commandes.filter((c) => c.patientId === user.id);

  const getStatusColor = (status) => {
    switch (status) {
      case 'en_attente': return colors.warning;
      case 'reçue': return colors.secondary;
      case 'en_preparation': return colors.primary;
      case 'prête': return colors.success;
      case 'livree': return colors.success;
      default: return colors.textLight;
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate("PatientCommandeDetail", {
          commande: item
        })
      }
    >
      <Card style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Commande #{item.id}</Text>
          <View style={[styles.badge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
            <Text style={[styles.badgeText, { color: getStatusColor(item.status) }]}>
              {item.status.toUpperCase().replace('_', ' ')}
            </Text>
          </View>
        </View>
        <Text style={styles.date}>📅 Créée le : {item.dateCreation}</Text>
      </Card>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={[colors.bgGradientStart, colors.bgGradientEnd]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Mes Commandes</Text>
          <Text style={styles.subtitle}>Suivi de vos livraisons</Text>
        </View>

        {loading ? (
          <Text style={styles.loading}>Chargement...</Text>
        ) : (
          <FlatList
            data={mine}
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
    paddingHorizontal: spacing.s,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  date: {
    ...typography.body,
    color: colors.textLight,
  },
  loading: {
    textAlign: "center",
    marginTop: spacing.xl,
    color: colors.textLight,
  }
});
