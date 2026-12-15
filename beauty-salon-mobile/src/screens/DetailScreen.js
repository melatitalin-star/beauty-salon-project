import React, { useCallback, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import ScreenHeader from "../components/ScreenHeader";
import CustomButton from "../components/CustomButton";
import { getLayananById } from "../services/api";
import { COLORS } from "../config";

const rupiah = (n) => "Rp" + Number(n || 0).toLocaleString("id-ID");

export default function DetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItem(await getLayananById(id));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const isNonaktif = item?.status === "Nonaktif";

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={loading ? styles.centerPage : { padding: 20, paddingBottom: 32 }}
    >
      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} />
      ) : error ? (
        <View>
          <Text style={styles.error}>{error}</Text>
          <CustomButton title="Coba Lagi" onPress={load} />
        </View>
      ) : (
        item && (
          <>
            <ScreenHeader
              title="Detail Layanan"
              subtitle="Informasi lengkap perawatan salon ♡"
              badge="✦ Detail"
            />
            <View style={styles.card}>
              <View style={styles.topRow}>
                <View style={styles.symbolBox}>
                  <Text style={styles.symbol}>♡</Text>
                </View>
                <View
                  style={[
                    styles.badge,
                    { backgroundColor: isNonaktif ? "#FFE5EC" : "#E8F7F0" }
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeText,
                      { color: isNonaktif ? COLORS.danger : COLORS.success }
                    ]}
                  >
                    {item.status || "Aktif"}
                  </Text>
                </View>
              </View>

              <Text style={styles.name}>{item.nama_layanan}</Text>
              <Text style={styles.price}>{rupiah(item.harga)}</Text>

              <View style={styles.divider} />

              <Text style={styles.label}>Kategori</Text>
              <Text style={styles.value}>{item.kategori}</Text>

              <Text style={styles.label}>Deskripsi</Text>
              <Text style={styles.value}>{item.deskripsi}</Text>

              <Text style={styles.label}>Durasi Perawatan</Text>
              <Text style={styles.value}>{item.durasi} menit</Text>
            </View>

            <CustomButton
              title="✎ Ubah Layanan"
              onPress={() =>
                navigation.navigate("FormLayanan", { mode: "edit", id })
              }
            />
          </>
        )
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  centerPage: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    padding: 22,
    marginBottom: 16
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  symbolBox: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: COLORS.lavender,
    alignItems: "center",
    justifyContent: "center"
  },
  symbol: { color: COLORS.primary, fontSize: 28, fontWeight: "700" },
  badge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: "700" },
  name: { color: COLORS.primaryDark, fontWeight: "800", fontSize: 22, marginTop: 14 },
  price: { color: COLORS.primary, fontWeight: "800", fontSize: 20, marginTop: 6, marginBottom: 14 },
  divider: { height: 1, backgroundColor: COLORS.border, marginBottom: 4 },
  label: { color: COLORS.muted, fontSize: 12, marginTop: 12, fontWeight: "600" },
  value: { color: COLORS.text, fontSize: 15, marginTop: 3, lineHeight: 21 },
  error: { color: COLORS.danger, marginBottom: 12 }
});