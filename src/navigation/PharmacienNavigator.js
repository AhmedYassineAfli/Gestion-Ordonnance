import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CommandeListScreen from "../screens/pharmacien/CommandeListScreen";
import CommandeDetailScreen from "../screens/pharmacien/CommandeDetailScreen";
import MedicamentListScreen from "../screens/pharmacien/MedicamentListScreen";
import MedicamentFormScreen from "../screens/pharmacien/MedicamentFormScreen";
import { colors } from "../styles/theme";

const Stack = createNativeStackNavigator();

export default function PharmacienNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.surface,
        headerTitleStyle: { fontWeight: "700" },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="PharmacienCommandeList"
        component={CommandeListScreen}
        options={{ title: "Commandes reçues" }}
      />
      <Stack.Screen
        name="PharmacienCommandeDetail"
        component={CommandeDetailScreen}
        options={{ title: "Détail commande" }}
      />
      <Stack.Screen
        name="MedicamentList"
        component={MedicamentListScreen}
        options={{ title: "Médicaments" }}
      />
      <Stack.Screen
        name="MedicamentForm"
        component={MedicamentFormScreen}
        options={{ title: "Modifier médicament" }}
      />
    </Stack.Navigator>
  );
}
