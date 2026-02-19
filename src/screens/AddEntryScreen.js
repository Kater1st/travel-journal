import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { loadEntries, saveEntries } from "../utils/storage";

/**
 * AddEntryScreen
 * - Collects title and notes
 * - Captures photo (camera)
 * - Captures GPS location
 * - Saves entry to local storage (AsyncStorage)
 */
export default function AddEntryScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [photoUri, setPhotoUri] = useState(null);
  const [location, setLocation] = useState(null);
  const [saving, setSaving] = useState(false);

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Camera permission is required to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.6,
      allowsEditing: true,
    });

    if (!result.canceled && result.assets?.length) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const addLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission needed", "Location permission is required to attach your location.");
      return;
    }

    const pos = await Location.getCurrentPositionAsync({});
    setLocation({
      lat: pos.coords.latitude,
      lon: pos.coords.longitude,
    });
  };

  const onSave = async () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Please enter a title.");
      return;
    }

    setSaving(true);

    const newEntry = {
      id: String(Date.now()),
      title: title.trim(),
      notes: notes.trim(),
      photoUri,
      location,
      createdAt: Date.now(),
    };

    const existing = await loadEntries();
    const updated = [newEntry, ...existing];
    const ok = await saveEntries(updated);

    setSaving(false);

    if (!ok) {
      Alert.alert("Error", "Failed to save entry. Try again.");
      return;
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Title *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Victoria Falls Trip"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Write something memorable..."
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={takePhoto}>
          <Text style={styles.btnText}>{photoUri ? "Retake Photo" : "Take Photo"}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={addLocation}>
          <Text style={styles.btnText}>{location ? "Location Added" : "Add Location"}</Text>
        </TouchableOpacity>
      </View>

      {photoUri ? <Image source={{ uri: photoUri }} style={styles.preview} /> : null}

      {location ? (
        <Text style={styles.locText}>
          📍 {location.lat.toFixed(5)}, {location.lon.toFixed(5)}
        </Text>
      ) : null}

      <TouchableOpacity
        style={[styles.saveBtn, saving && { opacity: 0.6 }]}
        onPress={onSave}
        disabled={saving}
      >
        <Text style={styles.saveBtnText}>{saving ? "Saving..." : "Save Entry"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  label: { fontWeight: "800", marginTop: 10, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12, backgroundColor: "#fff" },
  textArea: { minHeight: 100, textAlignVertical: "top" },
  row: { flexDirection: "row", gap: 10, marginTop: 12 },
  btn: { flex: 1, backgroundColor: "#111", padding: 12, borderRadius: 10 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "700" },
  preview: { marginTop: 12, width: "100%", height: 220, borderRadius: 12 },
  locText: { marginTop: 10, color: "#444" },
  saveBtn: { marginTop: 16, backgroundColor: "#2563eb", padding: 14, borderRadius: 12 },
  saveBtnText: { color: "#fff", textAlign: "center", fontWeight: "800" },
});
