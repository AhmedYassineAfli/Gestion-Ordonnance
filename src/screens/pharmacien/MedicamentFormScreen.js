import React, { useState } from "react";
import { View, Text, StyleSheet, Alert, SafeAreaView, ScrollView } from "react-native";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { useMedicamentStore } from "../../store/medicamentStore";
import { colors, spacing, typography } from "../../styles/theme";

import { LinearGradient } from "expo-linear-gradient";

export default function MedicamentFormScreen({ route, navigation }) {
  const { mode, medicament } = route.params || {};
  const { addMed, updateMed, deleteMed } = useMedicamentStore();
  const isEdit = mode === "edit";

  const [nom, setNom] = useState(medicament?.nom || "");
  const [dosage, setDosage] = useState(medicament?.dosage || "");
  const [forme, setForme] = useState(medicament?.forme || "");
  const [quantiteStock, setQuantiteStock] = useState(
    medicament?.quantiteStock?.toString() || "0"
  );

  const handleSave = async () => {
    if (!nom) {
      Alert.alert("Erreur", "Le nom du médicament est obligatoire");
      return;
    }

    const stock = parseInt(quantiteStock);
    if (isNaN(stock)) {
      Alert.alert("Erreur", "La quantité doit être un nombre valide");
      return;
    }

    const data = {
      id: isEdit ? medicament.id : "m" + Date.now(),
      nom,
      dosage,
      forme,
      quantiteStock: stock
    };

    try {
      if (isEdit) {
        await updateMed(medicament.id, data);
      } else {
        await addMed(data);
      }
      navigation.goBack();
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      Alert.alert("Erreur", "Impossible de sauvegarder le médicament");
    }
  };

  const handleDelete = async () => {
    if (isEdit) {
      await deleteMed(medicament.id);
      navigation.goBack();
    }
  };

  return (
    <LinearGradient colors={[colors.bgGradientStart, colors.bgGradientEnd]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>
            {isEdit ? "Modifier le médicament" : "Ajouter un médicament"}
          </Text>
          <Text style={styles.subtitle}>
            {isEdit ? "Mettez à jour les informations du médicament." : "Remplissez les détails du nouveau médicament."}
          </Text>

          <View style={styles.form}>
            <Input
              label="Nom du médicament"
              placeholder="Ex: Doliprane"
              value={nom}
              onChangeText={setNom}
            />
            <Input
              label="Dosage"
              placeholder="Ex: 1000mg"
              value={dosage}
              onChangeText={setDosage}
            />
            <Input
              label="Forme"
              placeholder="Ex: Comprimé"
              value={forme}
              onChangeText={setForme}
            />
            <Input
              label="Quantité en stock"
              placeholder="0"
              value={quantiteStock}
              onChangeText={setQuantiteStock}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.actions}>
            <Button title="💾 Enregistrer" onPress={handleSave} />

            {isEdit && (
              <Button
                title="🗑️ Supprimer"
                onPress={handleDelete}
                variant="secondary"
                style={styles.deleteButton}
              />
            )}
          </View>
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
  title: {
    ...typography.h1,
    color: colors.primaryDark,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textLight,
    marginBottom: spacing.xl,
  },
  form: {
    marginBottom: spacing.l,
  },
  actions: {
    gap: spacing.m,
  },
  deleteButton: {
    borderColor: colors.error,
  }
});
