import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from "react-native";
import { StorageService } from "../services/storageService";


export default function SettingsScreen() {
  const handleClear = () => {
    Alert.alert(
      "Clear History",
      "Delete all saved analyses?",
      [
        {
          text: "Cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await StorageService.clearHistory();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Settings
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={handleClear}
      >
        <Text style={styles.buttonText}>
          Clear History
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    padding: 20,
  },

  title: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "800",
    marginTop: 60,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#EF4444",
    padding: 18,
    borderRadius: 16,
  },

  buttonText: {
    color: "#FFF",
    textAlign: "center",
    fontWeight: "700",
  },
});