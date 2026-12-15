import React from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";
import { useAuth } from "../contexts/AuthContext";
import { COLORS } from "../config";

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const initial = (user?.email || "B").trim().charAt(0).toUpperCase() || "B";

  function handleLogout() {
    Alert.alert("Keluar", "Yakin ingin keluar dari akun ini?", [
      { text: "Batal", style: "cancel" },
      { text: "Keluar", style: "destructive", onPress: logout }
    ]);
  }

  return (
    <View style={styles.page}>
      <ScreenHeader
        title="Profil"
        subtitle="Informasi akun pengelola salon ♡"
        badge="✿ Admin"
      />

      <View style={styles.card}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
        </View>
        <Text style={styles.name}>Administrator Salon ✨</Text>
        <View style={styles.emailPill}>
          <Text style={styles.email}>{user?.email || "-"}</Text>
        </View>
      </View>

      <CustomButton
        title="Keluar dari Akun"
        variant="secondary"
        onPress={handleLogout}
      />
      <Text style={styles.note}>
        Akun ini merupakan login demo lokal untuk proyek kuliah.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background, padding: 20 },
  card: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 24,
    alignItems: "center",
    padding: 26,
    marginBottom: 16
  },
  avatarRing: {
    padding: 5,
    borderRadius: 42,
    backgroundColor: COLORS.blush,
    borderWidth: 1.5,
    borderColor: COLORS.border
  },
  avatar: {
    backgroundColor: COLORS.lavender,
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center"
  },
  avatarText: { color: COLORS.primary, fontSize: 30, fontWeight: "800" },
  name: { color: COLORS.primaryDark, fontWeight: "800", fontSize: 18, marginTop: 14 },
  emailPill: {
    backgroundColor: COLORS.blush,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 8
  },
  email: { color: COLORS.muted, fontSize: 13, fontWeight: "600" },
  note: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 12,
    textAlign: "center"
  }
});