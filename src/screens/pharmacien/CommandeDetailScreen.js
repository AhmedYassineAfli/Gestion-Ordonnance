import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Alert } from "react-native";
import Button from "../../components/common/Button";
import Card from "../../components/common/Card";
import { useCommandeStore } from "../../store/commandeStore";
import { useMedicamentStore } from "../../store/medicamentStore";
import { getOrdonnances } from "../../api/ordonnanceService";
import { colors, spacing, typography } from "../../styles/theme";
import { sendLocalNotification } from "../../utils/notificationHelper";

export default function CommandeDetailScreen({ route, navigation }) {
  const { commande } = route.params;
  const updateStatus = useCommandeStore((state) => state.updateStatus);
  const removeCommande = useCommandeStore((state) => state.removeCommande);
  const { medicaments, loadMedicaments, decrementStock } = useMedicamentStore();

  const [ordonnance, setOrdonnance] = useState(null);
  const [stockStatus, setStockStatus] = useState([]);
  const [canValidate, setCanValidate] = useState(false);

  useEffect(() => {
    loadMedicaments();
    const loadOrd = async () => {
      const ords = await getOrdonnances();
      const found = ords.find((o) => o.id === commande.ordonnanceId);
      setOrdonnance(found);
    };
    loadOrd();
  }, [commande.ordonnanceId]);

  useEffect(() => {
    if (ordonnance && medicaments.length > 0) {
      const status = ordonnance.medicaments
        .map((medPrescrit) => {
          const medStock = medicaments.find((m) => m.id === medPrescrit.idMedicament);

          // Skip unknown medications
          if (!medStock) {
            return null;
          }

          const required = medPrescrit.quantiteParJour * medPrescrit.duree;
          const available = medStock.quantiteStock;
          const isEnough = available >= required;

          return {
            ...medPrescrit,
            name: medStock.nom,
            required,
            available,
            isEnough
          };
        })
        .filter(item => item !== null); // Remove null entries

      setStockStatus(status);
      setCanValidate(status.every((s) => s.isEnough));
    }
  }, [ordonnance, medicaments]);

  const changeStatus = async (status) => {
    if (status === "prête" || status === "livree") {
      if (!canValidate) {
        Alert.alert("Stock insuffisant", "Impossible de valider la commande car certains médicaments sont manquants.");
        return;
      }

      // Deduct stock
      for (const item of stockStatus) {
        await decrementStock(item.idMedicament, item.required);
      }
    }

    await updateStatus(commande.id, status);

    // Simulate notification to patient
    let message = "";
    if (status === "acceptee") message = "Votre commande a été acceptée par la pharmacie.";
    if (status === "en_preparation") message = "Votre commande est en cours de préparation.";
    if (status === "prête") message = "Votre commande est prête ! Vous pouvez passer la récupérer.";

    if (message) {
      await sendLocalNotification(
        "Mise à jour de commande 📦",
        message
      );
    }

    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert(
      "Supprimer la commande",
      "Êtes-vous sûr de vouloir supprimer cette commande ? Cette action est irréversible.",
      [
        {
          text: "Annuler",
          style: "cancel"
        },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: async () => {
            await removeCommande(commande.id);
            await sendLocalNotification(
              "Commande supprimée 🗑️",
              `La commande #${commande.id} a été supprimée par la pharmacie.`
            );
            navigation.goBack();
          }
        }
      ]
    );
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

        {commande.adresseLivraison && (
          <Card style={styles.section}>
            <Text style={styles.label}>📍 Adresse de livraison</Text>
            <Text style={styles.value}>{commande.adresseLivraison}</Text>
          </Card>
        )}

        {commande.remarques && (
          <Card style={styles.section}>
            <Text style={styles.label}>📝 Remarques du patient</Text>
            <Text style={styles.value}>{commande.remarques}</Text>
          </Card>
        )}

        <Text style={styles.sectionTitle}>Vérification du Stock</Text>

        {stockStatus.map((item, index) => (
          <Card key={index} style={[styles.stockCard, !item.isEnough && styles.stockCardError]}>
            <View style={styles.stockHeader}>
              <Text style={styles.stockName}>{item.name}</Text>
              <Text style={[styles.stockBadge, item.isEnough ? styles.textSuccess : styles.textError]}>
                {item.isEnough ? "OK" : "MANQUANT"}
              </Text>
            </View>
            <Text style={styles.stockDetails}>
              Requis: {item.required} | En stock: {item.available}
            </Text>
          </Card>
        ))}

        <View style={styles.actions}>
          <Text style={styles.sectionTitle}>Changer le statut :</Text>

          <Button
            title="✅ Accepter la commande"
            onPress={() => changeStatus("acceptee")}
            variant="secondary"
            style={styles.actionBtn}
          />

          <Button
            title="⚙️ En préparation"
            onPress={() => changeStatus("en_preparation")}
            variant="secondary"
            style={styles.actionBtn}
          />

          <Button
            title={canValidate ? "✅ Prête / Disponible" : "⚠️ Stock Insuffisant"}
            onPress={() => changeStatus("prête")}
            disabled={!canValidate}
            style={[styles.actionBtn, !canValidate && styles.disabledBtn]}
          />

          <View style={styles.deleteSection}>
            <Button
              title="🗑️ Supprimer la commande"
              onPress={handleDelete}
              variant="secondary"
              style={styles.deleteBtn}
            />
          </View>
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
  sectionTitle: {
    ...typography.h3,
    color: colors.text,
    marginTop: spacing.m,
    marginBottom: spacing.m,
  },
  stockCard: {
    marginBottom: spacing.s,
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
  },
  stockCardError: {
    borderLeftColor: colors.error,
    backgroundColor: colors.error + '10',
  },
  stockHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  stockName: {
    fontWeight: "700",
    color: colors.text,
  },
  stockDetails: {
    ...typography.caption,
    color: colors.textLight,
  },
  stockBadge: {
    fontWeight: "700",
    fontSize: 12,
  },
  textSuccess: { color: colors.success },
  textError: { color: colors.error },
  actions: {
    marginTop: spacing.xl,
    gap: spacing.s,
  },
  actionBtn: {
    marginBottom: spacing.s,
  },
  disabledBtn: {
    opacity: 0.5,
  },
  deleteSection: {
    marginTop: spacing.xl,
    paddingTop: spacing.l,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  deleteBtn: {
    backgroundColor: colors.error + '15',
    borderColor: colors.error,
    borderWidth: 1,
  }
});
