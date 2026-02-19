import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "TRAVEL_JOURNAL_ENTRIES";

/**
 * Loads entries array from AsyncStorage.
 */
export async function loadEntries() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("loadEntries error:", err);
    return [];
  }
}

/**
 * Saves entries array into AsyncStorage.
 */
export async function saveEntries(entries) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    return true;
  } catch (err) {
    console.error("saveEntries error:", err);
    return false;
  }
}
