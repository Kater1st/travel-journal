import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image, ScrollView } from "react-native";
import { loadEntries, saveEntries } from "../utils/storage";

/**
 * EntryDetailScreen
 * - Loads a single entry by ID
 * - Displays full details + photo + location
 * - Allows deleting the entry
 */
export default function EntryDetailScreen({ route, navigation }) {
  const { entryId } = route.params;
  const [entry, setEntry] = useState(null);

  const refresh = async () => {
    const all = await loadEntries();
    const found = all.find((e) => e.id === entryId);
    setEntry(found || null);
  };

  useEffect(() => {
    refresh();
  }, []);

  const onDelete = async () => {
    Alert.alert("Delete Entry", "Are you sure you want to delete this entry?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const all = await loadEntries();
          const updated = all.filter((e) => e.id !== entryId);
          await saveEntries(updated);
          navigation.goBack();
        },
      },
    ]);
  };

  if (!entry) {
    return (
      <View style={styles.container}>
        <Text>Entry not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{entry.title}</Text>
      <Text style={styles.date}>{new Date(entry.createdAt).toLocaleString()}</Text>

      {entry.photoUri ? <Image source={{ uri: entry.photoUri }} style={styles.photo} /> : null}

      {entry.location?.lat ? (
        <Text style={styles.loc}>
          📍 {entry.location.lat.toFixed(5)}, {entry.location.lon.toFixed(5)}
        </Text>
      ) : (
        <Text style={styles.loc}>📍 No location saved</Text>
      )}

      <Text style={styles.notesLabel}>Notes</Text>
      <Text style={styles.notes}>{entry.notes || "No notes added."}</Text>

      <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
        <Text style={styles.deleteText}>Delete Entry</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, fontWeight: "800" },
  date: { marginTop: 6, color: "#666" },
  photo: { marginTop: 12, width: "100%", height: 240, borderRadius: 12 },
  loc: { marginTop: 10, color: "#444" },
  notesLabel: { marginTop: 14, fontWeight: "700" },
  notes: { marginTop: 6, color: "#333", lineHeight: 20 },
  deleteBtn: { marginTop: 20, backgroundColor: "#dc2626", padding: 14, borderRadius: 12 },
  deleteText: { color: "#fff", textAlign: "center", fontWeight: "800" },
});
