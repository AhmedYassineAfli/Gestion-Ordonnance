import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Modal, TouchableOpacity, FlatList } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Card from "../../components/common/Card";
import { useAuthStore } from "../../store/authStore";
import { useCommandeStore } from "../../store/commandeStore";
import pharmacies from "../../data/pharmacieList.json";
import { colors, spacing, typography, borderRadius, shadows } from "../../styles/theme";
import { sendLocalNotification } from "../../utils/notificationHelper";
import { useMedicamentStore } from "../../store/medicamentStore";
import { getOrdonnances } from "../../api/ordonnanceService";

export default function CommandeCreateScreen({ route, navigation }) {
  const { ordonnance } = route.params;
  const user = useAuthStore((state) => state.user);
  const addCommande = useCommandeStore((state) => state.addCommande);
  const { medicaments, loadMedicaments } = useMedicamentStore();

  const [pharmacieId, setPharmacieId] = useState(pharmacies[0].id);
  const [adresseLivraison, setAdresseLivraison] = useState("");
  const [remarques, setRemarques] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [stockStatus, setStockStatus] = useState([]);

  const selectedPharmacie = pharmacies.find(p => p.id === pharmacieId);

  
  React.useEffect(() => {
    loadMedicaments();
  }, []);


  React.useEffect(() => {
    if (medicaments.length > 0 && ordonnance) {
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
        .filter(item => item !== null); 

      setStockStatus(status);
    }
  }, [medicaments, ordonnance]);

  const handleCreate = async () => {
    // Check stock availability
    const outOfStock = stockStatus.filter(item => !item.isEnough);

    if (outOfStock.length > 0) {
      const medicamentNames = outOfStock.map(item => item.name).join(", ");
      await sendLocalNotification(
        "⚠️ Stock insuffisant",
        `Les médicaments suivants ne sont pas disponibles en quantité suffisante : ${medicamentNames}`
      );
      return; // Prevent order creation
    }

    const newCommande = {
      id: "c" + Date.now(),
      ordonnanceId: ordonnance.id,
      patientId: user.id,
      pharmacienId: pharmacieId,
      status: "en_attente",
      dateCreation: new Date().toISOString().split("T")[0],
      adresseLivraison,
      remarques
    };

    await addCommande(newCommande);
    await sendLocalNotification(
      "Nouvelle commande reçue ! 💊",
      `Le patient ${user.name} a envoyé une nouvelle ordonnance.`
    );
    navigation.navigate("PatientCommandeList");
  };

  const renderPharmacyItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.pharmacyItem,
        item.id === pharmacieId && styles.pharmacyItemActive
      ]}
      onPress={() => {
        setPharmacieId(item.id);
        setModalVisible(false);
      }}
    >
      <Text style={[
        styles.pharmacyName,
        item.id === pharmacieId && styles.pharmacyNameActive
      ]}>
        {item.nom}
      </Text>
      {item.id === pharmacieId && <Text style={styles.checkIcon}>✓</Text>}
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={[colors.bgGradientStart, colors.bgGradientEnd]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Nouvelle commande</Text>
          <Text style={styles.subtitle}>Pour l'ordonnance #{ordonnance.id}</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Choisir une pharmacie</Text>
            <TouchableOpacity
              style={styles.selector}
              onPress={() => setModalVisible(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.selectorText}>{selectedPharmacie?.nom || "Sélectionner..."}</Text>
              <Text style={styles.selectorIcon}>▼</Text>
            </TouchableOpacity>
          </View>

          <Input
            label="Adresse de livraison"
            placeholder="Ex: 10 rue des Lilas"
            value={adresseLivraison}
            onChangeText={setAdresseLivraison}
          />

          <Input
            label="Remarques (Optionnel)"
            placeholder="Instructions particulières..."
            value={remarques}
            onChangeText={setRemarques}
          />

          {/* Stock Status Section */}
          {stockStatus.length > 0 && (
            <Card style={styles.stockCard}>
              <Text style={styles.stockTitle}>📦 Disponibilité des médicaments</Text>
              {stockStatus.map((item, index) => (
                <View key={index} style={styles.stockItem}>
                  <View style={styles.stockInfo}>
                    <Text style={styles.medicamentName}>{item.name}</Text>
                    <Text style={styles.stockDetails}>
                      Requis: {item.required} | Disponible: {item.available}
                    </Text>
                  </View>
                  <View style={[
                    styles.stockBadge,
                    item.isEnough ? styles.stockBadgeSuccess : styles.stockBadgeError
                  ]}>
                    <Text style={styles.stockBadgeText}>
                      {item.isEnough ? "✓" : "✕"}
                    </Text>
                  </View>
                </View>
              ))}
            </Card>
          )}

          {/* Warning if stock insufficient */}
          {stockStatus.some(item => !item.isEnough) && (
            <Card style={styles.warningCard}>
              <Text style={styles.warningIcon}>⚠️</Text>
              <Text style={styles.warningText}>
                Certains médicaments ne sont pas disponibles en quantité suffisante.
                Veuillez contacter la pharmacie ou choisir une autre pharmacie.
              </Text>
            </Card>
          )}

          <View style={styles.footer}>
            <Button
              title="✅ Valider la commande"
              onPress={handleCreate}
              disabled={stockStatus.some(item => !item.isEnough)}
            />
          </View>
        </ScrollView>

        {/* Pharmacy Selection Modal */}
        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Sélectionnez une pharmacie</Text>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text style={styles.closeButton}>✕</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={pharmacies}
                keyExtractor={(item) => item.id}
                renderItem={renderPharmacyItem}
                contentContainerStyle={styles.list}
              />
            </View>
          </View>
        </Modal>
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
  title: {
    ...typography.h1,
    color: colors.primaryDark,
    marginBottom: spacing.xs
  },
  subtitle: {
    ...typography.body,
    color: colors.textLight,
    marginBottom: spacing.xl,
  },
  formGroup: {
    marginBottom: spacing.m,
  },
  label: {
    ...typography.caption,
    marginBottom: spacing.xs,
    marginLeft: spacing.xs,
    fontWeight: "700",
    color: colors.primaryDark,
  },
  selector: {
    backgroundColor: colors.glass,
    borderRadius: borderRadius.m,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: spacing.m,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    ...shadows.small,
  },
  selectorText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "500",
  },
  selectorIcon: {
    color: colors.primary,
    fontSize: 12,
  },
  footer: {
    marginTop: spacing.l,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    padding: spacing.l,
    maxHeight: "60%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: spacing.m,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.primaryDark,
  },
  closeButton: {
    fontSize: 20,
    color: colors.textLight,
    padding: spacing.xs,
  },
  list: {
    paddingBottom: spacing.xl,
  },
  pharmacyItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: spacing.m,
    borderRadius: borderRadius.m,
    marginBottom: spacing.s,
    backgroundColor: colors.background,
  },
  pharmacyItemActive: {
    backgroundColor: colors.primary + "15", // 15% opacity
    borderWidth: 1,
    borderColor: colors.primary,
  },
  pharmacyName: {
    fontSize: 16,
    color: colors.text,
    fontWeight: "500",
  },
  pharmacyNameActive: {
    color: colors.primary,
    fontWeight: "700",
  },
  checkIcon: {
    color: colors.primary,
    fontWeight: "bold",
  },
  // Stock Status Styles
  stockCard: {
    marginTop: spacing.m,
    marginBottom: spacing.m,
  },
  stockTitle: {
    ...typography.h3,
    color: colors.primaryDark,
    marginBottom: spacing.m,
  },
  stockItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.s,
    borderBottomWidth: 1,
    borderBottomColor: colors.glassBorder,
  },
  stockInfo: {
    flex: 1,
  },
  medicamentName: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 4,
  },
  stockDetails: {
    fontSize: 13,
    color: colors.textLight,
  },
  stockBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: spacing.s,
  },
  stockBadgeSuccess: {
    backgroundColor: "#4CAF50",
  },
  stockBadgeError: {
    backgroundColor: "#F44336",
  },
  stockBadgeText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  // Warning Card Styles
  warningCard: {
    marginTop: spacing.m,
    backgroundColor: "#FFF3E0",
    borderLeftWidth: 4,
    borderLeftColor: "#FF9800",
    flexDirection: "row",
    alignItems: "center",
  },
  warningIcon: {
    fontSize: 24,
    marginRight: spacing.m,
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: "#E65100",
    lineHeight: 20,
  }
});
