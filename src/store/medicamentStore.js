import { create } from "zustand";
import {
  getMedicaments,
  addMedicament,
  updateMedicament,
  deleteMedicament
} from "../api/medicamentService";

export const useMedicamentStore = create((set) => ({
  medicaments: [],
  loading: false,

  loadMedicaments: async () => {
    set({ loading: true });
    const data = await getMedicaments();
    set({ medicaments: data, loading: false });
  },

  addMed: async (med) => {
    const updated = await addMedicament(med);
    set({ medicaments: updated });
  },

  updateMed: async (id, updatedMed) => {
    const updated = await updateMedicament(id, updatedMed);
    set({ medicaments: updated });
  },

  deleteMed: async (id) => {
    const updated = await deleteMedicament(id);
    set({ medicaments: updated });
  },

  decrementStock: async (id, quantity) => {
    const meds = await getMedicaments();
    const med = meds.find((m) => m.id === id);
    if (med) {
      const newStock = Math.max(0, med.quantiteStock - quantity);
      const updated = await updateMedicament(id, { quantiteStock: newStock });
      set({ medicaments: updated });
    }
  }
}));
