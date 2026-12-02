import { initialShifts } from "../data/mockData";

const STORAGE_KEY = "kotova-shifts";

export function loadShifts() {
  try {
    const savedShifts = localStorage.getItem(STORAGE_KEY);

    if (savedShifts === null) {
      return initialShifts;
    }

    const parsedShifts = JSON.parse(savedShifts);

    if (!Array.isArray(parsedShifts)) {
      return initialShifts;
    }

    return parsedShifts;
  } catch (error) {
    console.error("Failed to load shifts:", error);
    return initialShifts;
  }
}

export function saveShifts(shifts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(shifts));
  } catch (error) {
    console.error("Failed to save shifts:", error);
  }
}
