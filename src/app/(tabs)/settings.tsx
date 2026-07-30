import { clearAuth } from "@/auth/storage";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
// Import the Expo SQLite module for the inline drop function
import * as SQLite from "expo-sqlite";
// Import your initialization script so it can rebuild the database immediately
import { initializeDatabase } from "../../../database/init";
import { resetDatabase } from "../../../database/reset";
import { syncAll } from "../../../services/syncService";

export default function Settings() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSync() {
    try {
      setLoading(true);
      setMessage("");

      await syncAll();

      setMessage("Sync completed successfully!");
    } catch (error) {
      console.error(error);
      setMessage("Sync failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResetDatabase() {
    try {
      setLoading(true);

      await resetDatabase();
      await clearAuth();

      setMessage("Database reset successfully.");
    } catch (error) {
      console.log(error);
      setMessage("Reset failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      <Pressable style={styles.button} onPress={handleSync} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.buttonText}>Sync Data</Text>
        )}
      </Pressable>

      <Pressable
        style={[styles.button, { backgroundColor: "#DC2626", marginTop: 15 }]}
        onPress={handleResetDatabase}
        disabled={loading}
      >
        <Text style={styles.buttonText}>Reset Database</Text>
      </Pressable>

      {/* Corrected Inline Drop Database Button */}
      <Pressable
        style={[styles.button, { backgroundColor: "#7F1D1D", marginTop: 15 }]}
        disabled={loading}
        onPress={async () => {
          try {
            setLoading(true);
            setMessage("");

            // 1. Target the exact correct file name you updated in database.ts
            const targetDb = "gradelensv2.db";

            // 2. Open a temporary handle to the active DB to shut it down and free file locks
            const db = await SQLite.openDatabaseAsync(targetDb);
            await db.closeAsync();

            // 3. Delete the actual file from storage safely
            await SQLite.deleteDatabaseAsync(targetDb);

            // 4. Wipe authentication tokens
            // await clearAuth();

            // 5. Reinitialize the database cleanly so the app functions instantly with the fresh schema
            await initializeDatabase();

            setMessage("Database file deleted and clean layout initialized!");
          } catch (error) {
            console.error(error);
            setMessage("Failed to delete database file.");
          } finally {
            setLoading(false);
          }
        }}
      >
        <Text style={styles.buttonText}>Drop Database File</Text>
      </Pressable>

      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  message: {
    marginTop: 20,
    fontSize: 16,
  },
});
