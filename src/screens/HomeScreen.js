import React, { useCallback, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { loadEntries } from "../utils/storage";

/**
 * HomeScreen
 * - Loads entries from local storage (AsyncStorage)
 * - Shows list of saved journal entries
 * - Navigates to AddEntry and EntryDetail screens
 */
export default function HomeScreen({ navigation }) {
  const [entries, setEntries] = useState([]);

  const refresh = async () => {
    const data = await loadEntries();
    data.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    setEntries(data);
  };

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [])
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate("AddEntry")}>
        <Text style={styles.addBtnText}>+ Add Entry</Text>
      </TouchableOpacity>

      {entries.length === 0 ? (
        <Text style={styles.emptyText}>No entries yet. Tap “Add Entry” to create one.</Text>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("EntryDetail", { entryId: item.id })}
            >
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Text>
              <Text style={styles.meta}>
                {item.location?.lat
                  ? `📍 ${item.location.lat.toFixed(4)}, ${item.location.lon.toFixed(4)}`
                  : "📍 No location"}
              </Text>
              <Text style={styles.meta}>{item.photoUri ? "📷 Photo attached" : "📷 No photo"}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  addBtn: { backgroundColor: "#111", padding: 14, borderRadius: 10, marginBottom: 12 },
  addBtnText: { color: "#fff", textAlign: "center", fontWeight: "800" },
  emptyText: { marginTop: 24, color: "#555" },
  card: { padding: 14, borderRadius: 12, borderWidth: 1, borderColor: "#ddd", marginBottom: 10 },
  title: { fontSize: 16, fontWeight: "800" },
  date: { marginTop: 6, color: "#666" },
  meta: { marginTop: 4, color: "#444" },
});
