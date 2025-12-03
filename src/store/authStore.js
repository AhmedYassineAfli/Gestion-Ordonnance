import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USER_KEY = "authenticated_user";

export const useAuthStore = create((set) => ({
  user: null,
  isInitialized: false,

  // Initialize auth state from AsyncStorage on app startup
  initializeAuth: async () => {
    try {
      const savedUser = await AsyncStorage.getItem(USER_KEY);
      if (savedUser) {
        set({ user: JSON.parse(savedUser), isInitialized: true });
      } else {
        set({ isInitialized: true });
      }
    } catch (error) {
      console.error("Error loading user from storage:", error);
      set({ isInitialized: true });
    }
  },

  
  login: async (user) => {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
      set({ user });
    } catch (error) {
      console.error("Error saving user to storage:", error);
    }
  },

  
  logout: async () => {
    try {
      await AsyncStorage.removeItem(USER_KEY);
      set({ user: null });
    } catch (error) {
      console.error("Error removing user from storage:", error);
    }
  },
}));
