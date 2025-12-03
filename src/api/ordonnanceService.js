import { getItem, saveItem } from "./asyncStorage";
import ords from "../data/ordonnances.json";

const ORDONNANCE_KEY = "ordonnances";

export const getOrdonnances = async () => {
  let data = await getItem(ORDONNANCE_KEY);
  if (!data || data.length === 0) {
    data = ords;
    await saveItem(ORDONNANCE_KEY, data);
  }
  return data;
};
