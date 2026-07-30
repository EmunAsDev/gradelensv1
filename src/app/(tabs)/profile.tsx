import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { getCurrentSession } from "../../../database/session";
import { logoutUser } from "../../../services/authService";

export default function Profile() {
  const [employee, setEmployee] = useState<any>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const session = await getCurrentSession();

    setEmployee(session);
  }

  async function handleLogout() {
    try {
      await logoutUser();

      router.replace("/login");
    } catch (error) {
      console.log("Logout error:", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      {employee ? (
        <>
          <Text style={styles.info}>
            Name: {employee.firstname} {employee.lastname}
          </Text>

          <Text style={styles.info}>Email: {employee.email}</Text>

          <Pressable style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>
        </>
      ) : (
        <Text>No employee data found.</Text>
      )}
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
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  info: {
    fontSize: 18,
    marginBottom: 10,
  },

  logoutButton: {
    marginTop: 30,
    backgroundColor: "#DC2626",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 12,
  },

  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  clearButton: {
    marginTop: 15,
    backgroundColor: "#6B7280",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 12,
  },

  clearText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
