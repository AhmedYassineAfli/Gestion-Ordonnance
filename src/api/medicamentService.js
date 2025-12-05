import { getItem, saveItem } from "./asyncStorage";
import preset from "../data/medicamentPresetList.json";

const MEDICAMENT_KEY = "medicaments";

export const getMedicaments = async () => {
  let meds = await getItem(MEDICAMENT_KEY);

  if (!meds || meds.length === 0) {
    meds = preset;
    await saveItem(MEDICAMENT_KEY, meds);
  } else {
    // Sync: Add any new medications from preset that are missing in storage
    const currentIds = meds.map(m => m.id);
    const newItems = preset.filter(p => !currentIds.includes(p.id));

    if (newItems.length > 0) {
      meds = [...meds, ...newItems];
      await saveItem(MEDICAMENT_KEY, meds);
    }
  }

  return meds;
};

export const addMedicament = async (medicament) => {
  const meds = await getMedicaments();
  const newList = [...meds, medicament];
  await saveItem(MEDICAMENT_KEY, newList);
  return newList;
};

export const updateMedicament = async (id, updated) => {
  const meds = await getMedicaments();
  const newList = meds.map((m) => (m.id === id ? { ...m, ...updated } : m));
  await saveItem(MEDICAMENT_KEY, newList);
  return newList;
};

export const deleteMedicament = async (id) => {
  const meds = await getMedicaments();
  const newList = meds.filter((m) => m.id !== id);
  await saveItem(MEDICAMENT_KEY, newList);
  return newList;
};
