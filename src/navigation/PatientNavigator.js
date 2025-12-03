import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TouchableOpacity, Text } from "react-native";
import { useAuthStore } from "../store/authStore";
import { colors } from "../styles/theme";

// Import des screens Patient
import OrdonnanceListScreen from "../screens/patient/OrdonnanceListScreen";
import OrdonnanceDetailScreen from "../screens/patient/OrdonnanceDetailScreen";
import CommandeCreateScreen from "../screens/patient/CommandeCreateScreen";
import CommandeListScreen from "../screens/patient/CommandeListScreen";
import CommandeDetailScreen from "../screens/patient/CommandeDetailScreen";

const Stack = createNativeStackNavigator();

export default function PatientNavigator() {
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
        name="PatientOrdonnanceList"
        component={OrdonnanceListScreen}
        options={{
          title: "Mes ordonnances",
          headerRight: () => <HeaderRight />,
        }}
      />

      <Stack.Screen
        name="OrdonnanceDetail"
        component={OrdonnanceDetailScreen}
        options={{
          title: "Détail ordonnance",
          headerRight: () => <HeaderRight />,
        }}
      />

      <Stack.Screen
        name="CommandeCreate"
        component={CommandeCreateScreen}
        options={{
          title: "Nouvelle commande",
          headerRight: () => <HeaderRight />,
        }}
      />

      <Stack.Screen
        name="PatientCommandeList"
        component={CommandeListScreen}
        options={{
          title: "Mes commandes",
          headerRight: () => <HeaderRight />,
        }}
      />

      <Stack.Screen
        name="PatientCommandeDetail"
        component={CommandeDetailScreen}
        options={{
          title: "Détail commande",
          headerRight: () => <HeaderRight />,
        }}
      />
    </Stack.Navigator>
  );
}
