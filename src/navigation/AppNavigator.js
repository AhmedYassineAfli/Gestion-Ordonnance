import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuthStore } from "../store/authStore";
import AuthNavigator from "./AuthNavigator";
import PatientNavigator from "./PatientNavigator";
import PharmacienNavigator from "./PharmacienNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const user = useAuthStore((state) => state.user);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user && (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      )}

      {user && user.role === "patient" && (
        <Stack.Screen name="Patient" component={PatientNavigator} />
      )}

      {user && user.role === "pharmacien" && (
        <Stack.Screen name="Pharmacien" component={PharmacienNavigator} />
      )}
    </Stack.Navigator>
  );
}
