import React, { useEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";
import { useCommandeStore } from "../../store/commandeStore";
import { useAuthStore } from "../../store/authStore";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { colors, spacing, typography } from "../../styles/theme";

export default function CommandeListScreen({ navigation }) {
  const { commandes, loadCommandes, loading } = useCommandeStore();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    loadCommandes();
  }, []);

  const mine = commandes.filter((c) => c.pharmacienId === user.id);

  const getStatusColor = (status) => {
    switch (status) {
      case 'en_attente': return colors.warning;
      case 'acceptee': return colors.secondary;
      case 'prete': return colors.primary;
      case 'livree': return colors.success;
      default: return colors.textLight;
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() =>
        navigation.navigate("PharmacienCommandeDetail", {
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
        <Text style={styles.patient}>👤 Patient: {item.patientId}</Text>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Commandes à traiter</Text>
        <Text style={styles.subtitle}>Gestion des ordonnances reçues</Text>
      </View>

      <View style={styles.actionContainer}>
        <Button
          title="💊 Gérer les médicaments"
          onPress={() => navigation.navigate("MedicamentList")}
          variant="secondary"
        />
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
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  header: {
    padding: spacing.l,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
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
    paddingHorizontal: spacing.s,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  patient: {
    ...typography.body,
    color: colors.textLight,
  },
  loading: {
    textAlign: "center",
    marginTop: spacing.xl,
    color: colors.textLight,
  }
});
