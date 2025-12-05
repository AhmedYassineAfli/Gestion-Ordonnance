import { getItem, saveItem } from "./asyncStorage";
import ords from "../data/ordonnances.json";

const ORDONNANCE_KEY = "ordonnances";

export const getOrdonnances = async () => {
  const data = ords;
  await saveItem(ORDONNANCE_KEY, data);
  return data;
};
