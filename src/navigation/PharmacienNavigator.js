import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TouchableOpacity, Text } from "react-native";
import { useAuthStore } from "../store/authStore";
import CommandeListScreen from "../screens/pharmacien/CommandeListScreen";
import CommandeDetailScreen from "../screens/pharmacien/CommandeDetailScreen";
import MedicamentListScreen from "../screens/pharmacien/MedicamentListScreen";
import MedicamentFormScreen from "../screens/pharmacien/MedicamentFormScreen";
import { colors } from "../styles/theme";

const Stack = createNativeStackNavigator();

export default function PharmacienNavigator() {
  const logout = useAuthStore((state) => state.logout);

  const HeaderRight = () => (
    <TouchableOpacity onPress={logout} style={{ marginRight: 12 }}>
      <Text style={{ color: "#fff", fontWeight: "600" }}>Déconnexion</Text>
    </TouchableOpacity>
  );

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
        options={{
          title: "Commandes reçues",
          headerRight: () => <HeaderRight />,
        }}
      />
      <Stack.Screen
        name="PharmacienCommandeDetail"
        component={CommandeDetailScreen}
        options={{
          title: "Détail commande",
          headerRight: () => <HeaderRight />,
        }}
      />
      <Stack.Screen
        name="MedicamentList"
        component={MedicamentListScreen}
        options={{
          title: "Médicaments",
          headerRight: () => <HeaderRight />,
        }}
      />
      <Stack.Screen
        name="MedicamentForm"
        component={MedicamentFormScreen}
        options={{
          title: "Modifier médicament",
          headerRight: () => <HeaderRight />,
        }}
      />
    </Stack.Navigator>
  );
}
