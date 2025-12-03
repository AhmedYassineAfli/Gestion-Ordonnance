import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from "react-native";
import { Picker } from "@react-native-picker/picker";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { useAuthStore } from "../../store/authStore";
import { useCommandeStore } from "../../store/commandeStore";
import pharmacies from "../../data/pharmacieList.json";
import { colors, spacing, typography, borderRadius } from "../../styles/theme";

export default function CommandeCreateScreen({ route, navigation }) {
  const { ordonnance } = route.params;
  const user = useAuthStore((state) => state.user);
  const addCommande = useCommandeStore((state) => state.addCommande);

  const [pharmacieId, setPharmacieId] = useState(pharmacies[0].id);
  const [adresseLivraison, setAdresseLivraison] = useState("");
  const [remarques, setRemarques] = useState("");

  const handleCreate = async () => {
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
    navigation.navigate("PatientCommandeList");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Nouvelle commande</Text>
        <Text style={styles.subtitle}>Pour l'ordonnance #{ordonnance.id}</Text>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Choisir une pharmacie</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={pharmacieId}
              onValueChange={(val) => setPharmacieId(val)}
              style={styles.picker}
            >
              {pharmacies.map((p) => (
                <Picker.Item key={p.id} label={p.nom} value={p.id} />
              ))}
            </Picker>
          </View>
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

        <View style={styles.footer}>
          <Button title="✅ Valider la commande" onPress={handleCreate} />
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
    fontWeight: "600",
  },
  pickerContainer: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.m,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  picker: {
    height: 50,
  },
  footer: {
    marginTop: spacing.l,
  }
});
