import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";
import { getLayanan } from "../services/api";
import { COLORS } from "../config";
import { useAuth } from "../contexts/AuthContext";

export default function DashboardScreen({ navigation }) {
  const [layanan, setLayanan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const { user } = useAuth();

  const load = useCallback(async ({ showSpinner = false } = {}) => {
    if (showSpinner) setLoading(true);
    else setRefreshing(true);
    setError("");

    try {
      const data = await getLayanan();
      setLayanan(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load({ showSpinner: layanan.length === 0 });
    }, [load, layanan.length])
  );

  const totalCount = layanan.length;
  const aktifCount = layanan.filter((x) => x.status !== "Nonaktif").length;

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={{ padding: 20, paddingBottom: 32 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => load({ showSpinner: false })}
          tintColor={COLORS.primary}
          colors={[COLORS.primary]}
        />
      }
    >
      <ScreenHeader
        title="Beauty Salon"
        subtitle={`Halo, ${user?.email || "Admin"}! Selamat datang ♡`}
        badge="✿ Salon"
      />

      <View style={styles.hero}>
        <View style={styles.heroBadge}>
          <Text style={styles.heroBadgeText}>✦ Self-Care Studio</Text>
        </View>
        <Text style={styles.heroTitle}>Rawat diri, mulai dari sini ✨</Text>
        <Text style={styles.heroText}>
          Kelola daftar perawatan & layanan salon cantikmu dalam satu tempat.
        </Text>
      </View>

      <Text style={styles.section}>Ringkasan Layanan ♡</Text>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <View style={styles.statIcon}>
            <Text style={styles.statIconText}>✿</Text>
          </View>
          {loading ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : (
            <>
              <Text style={styles.number}>{totalCount}</Text>
              <Text style={styles.statLabel}>Total layanan</Text>
            </>
          )}
        </View>

        <View style={styles.stat}>
          <View style={[styles.statIcon, { backgroundColor: "#E8F7F0" }]}>
            <Text style={[styles.statIconText, { color: COLORS.success }]}>✓</Text>
          </View>
          {loading ? (
            <ActivityIndicator color={COLORS.primary} />
          ) : (
            <>
              <Text style={[styles.number, { color: COLORS.success }]}>
                {aktifCount}
              </Text>
              <Text style={styles.statLabel}>Layanan aktif</Text>
            </>
          )}
        </View>
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}
      {error ? (
        <CustomButton
          title="Coba Lagi"
          onPress={() => load({ showSpinner: true })}
        />
      ) : null}

      <CustomButton
        title="Lihat Daftar Layanan ✿"
        onPress={() => navigation.navigate("Layanan")}
      />
      <CustomButton
        title="+ Tambah Layanan Baru"
        variant="secondary"
        onPress={() => navigation.navigate("FormLayanan", { mode: "tambah" })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  hero: {
    backgroundColor: COLORS.primary,
    padding: 22,
    borderRadius: 24,
    marginBottom: 22,
    borderWidth: 1.5,
    borderColor: COLORS.roseAccent,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 3
  },
  heroBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.24)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 10
  },
  heroBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "700"
  },
  heroTitle: { color: COLORS.white, fontSize: 21, fontWeight: "800" },
  heroText: { color: "#FFF0F6", marginTop: 8, lineHeight: 21, fontSize: 13.5 },
  section: {
    color: COLORS.primaryDark,
    fontWeight: "800",
    fontSize: 17,
    marginBottom: 12
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 18
  },
  stat: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
    borderWidth: 1.5,
    borderRadius: 20,
    padding: 18
  },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: COLORS.lavender,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10
  },
  statIconText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "800"
  },
  number: { color: COLORS.primaryDark, fontSize: 32, fontWeight: "800" },
  statLabel: { color: COLORS.muted, marginTop: 4, fontSize: 13 },
  error: { color: COLORS.danger, marginBottom: 8 }
});