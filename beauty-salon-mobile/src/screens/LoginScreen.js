import React, { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { useAuth } from "../contexts/AuthContext";
import { COLORS } from "../config";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  function masuk() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      Alert.alert("Periksa email", "Masukkan alamat email yang valid.");
      return;
    }
    if (password.length < 4) {
      Alert.alert("Periksa password", "Password minimal 4 karakter.");
      return;
    }
    login(trimmedEmail);
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.page}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoOuter}>
          <View style={styles.logo}>
            <Text style={styles.spark}>✿</Text>
          </View>
        </View>

        <Text style={styles.title}>Beauty Salon</Text>
        <View style={styles.pillTag}>
          <Text style={styles.subtitle}>♡ Beauty • Treatment • Self Care ♡</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.welcome}>Selamat Datang ✨</Text>
          <Text style={styles.hint}>Masuk untuk mengelola layanan salon cantikmu.</Text>

          <CustomInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="nama@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <CustomInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Minimal 4 karakter"
            secureTextEntry
          />

          <CustomButton title="Masuk ke Salon ♡" onPress={masuk} />
          <Text style={styles.note}>
            Login demo lokal untuk kebutuhan pengujian proyek.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24
  },
  logoOuter: {
    alignSelf: "center",
    padding: 6,
    borderRadius: 32,
    backgroundColor: COLORS.blush,
    borderWidth: 1.5,
    borderColor: COLORS.border
  },
  logo: {
    width: 74,
    height: 74,
    borderRadius: 26,
    backgroundColor: COLORS.lavender,
    alignItems: "center",
    justifyContent: "center"
  },
  spark: { color: COLORS.primary, fontSize: 38 },
  title: {
    textAlign: "center",
    color: COLORS.primaryDark,
    fontSize: 30,
    fontWeight: "800",
    marginTop: 12
  },
  pillTag: {
    alignSelf: "center",
    backgroundColor: COLORS.lavender,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 6,
    marginBottom: 24
  },
  subtitle: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: "600"
  },
  form: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2
  },
  welcome: { fontSize: 21, fontWeight: "800", color: COLORS.primaryDark },
  hint: { color: COLORS.muted, marginBottom: 18, marginTop: 4 },
  note: {
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 10
  }
});