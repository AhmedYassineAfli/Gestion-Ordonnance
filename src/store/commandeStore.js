import { create } from "zustand";
import {
  getCommandes,
  addCommande,
  updateCommandeStatus
} from "../api/commandeService";

export const useCommandeStore = create((set) => ({
  commandes: [],
  loading: false,

  loadCommandes: async () => {
    set({ loading: true });
    const data = await getCommandes();
    set({ commandes: data, loading: false });
  },

  addCommande: async (commande) => {
    const updated = await addCommande(commande);
    set({ commandes: updated });
  },

  updateStatus: async (id, status) => {
    const updated = await updateCommandeStatus(id, status);
    set({ commandes: updated });
  }
}));
