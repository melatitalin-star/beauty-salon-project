import React, { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import ScreenHeader from "../components/ScreenHeader";
import ServiceCard from "../components/ServiceCard";
import CustomButton from "../components/CustomButton";
import { getLayanan, hapusLayanan } from "../services/api";
import { COLORS } from "../config";

export default function ServicesScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedKategori, setSelectedKategori] = useState("Semua");

  const load = useCallback(async ({ showSpinner = false } = {}) => {
    if (showSpinner) setLoading(true);
    else setRefreshing(true);
    setError("");

    try {
      const data = await getLayanan();
      setItems(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load({ showSpinner: items.length === 0 });
    }, [load, items.length])
  );

  const kategoriList = useMemo(() => {
    const unik = new Set(
      items.map((x) => (x.kategori || "").trim()).filter(Boolean)
    );
    return ["Semua", ...Array.from(unik)];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const cocokKategori =
        selectedKategori === "Semua" ||
        (item.kategori || "").toLowerCase() === selectedKategori.toLowerCase();
      const cocokCari =
        !q ||
        (item.nama_layanan || "").toLowerCase().includes(q) ||
        (item.kategori || "").toLowerCase().includes(q) ||
        (item.deskripsi || "").toLowerCase().includes(q);
      return cocokKategori && cocokCari;
    });
  }, [items, search, selectedKategori]);

  function confirmDelete(item) {
    Alert.alert("Hapus layanan", `Hapus "${item.nama_layanan}"?`, [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          setDeletingId(item.id);
          try {
            await hapusLayanan(item.id);
            setItems((prev) => prev.filter((x) => x.id !== item.id));
          } catch (e) {
            Alert.alert("Gagal menghapus", e.message);
          } finally {
            setDeletingId(null);
          }
        }
      }
    ]);
  }

  return (
    <View style={styles.page}>
      <View style={styles.top}>
        <ScreenHeader
          title="Daftar Layanan"
          subtitle="Pilih perawatan untuk melihat detailnya ♡"
          badge={`${items.length} menu`}
        />
        <CustomButton
          title="+ Tambah Layanan ✿"
          onPress={() => navigation.navigate("FormLayanan", { mode: "tambah" })}
        />

        {items.length > 0 && (
          <>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Cari perawatan atau kategori..."
              placeholderTextColor="#C4A3B3"
              style={styles.searchInput}
            />

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={kategoriList}
              keyExtractor={(k) => k}
              contentContainerStyle={styles.chipRow}
              renderItem={({ item: kat }) => {
                const aktif = selectedKategori === kat;
                return (
                  <Pressable
                    onPress={() => setSelectedKategori(kat)}
                    style={[styles.chip, aktif && styles.chipActive]}
                  >
                    <Text style={[styles.chipText, aktif && styles.chipTextActive]}>
                      {kat}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </>
        )}
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={{ marginTop: 35 }}
        />
      ) : error ? (
        <View style={{ padding: 20 }}>
          <Text style={styles.error}>{error}</Text>
          <CustomButton
            title="Coba Lagi"
            onPress={() => load({ showSpinner: true })}
          />
        </View>
      ) : (
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 28 }}
          renderItem={({ item }) => (
            <View>
              <ServiceCard
                item={item}
                onPress={() =>
                  navigation.navigate("DetailLayanan", { id: item.id })
                }
              />
              <View style={styles.actions}>
                <Pressable
                  style={styles.actionPill}
                  onPress={() =>
                    navigation.navigate("FormLayanan", {
                      mode: "edit",
                      id: item.id
                    })
                  }
                >
                  <Text style={styles.link}>✎ Edit</Text>
                </Pressable>
                <Pressable
                  style={[styles.actionPill, styles.deletePill]}
                  disabled={deletingId === item.id}
                  onPress={() => confirmDelete(item)}
                >
                  <Text style={styles.delete}>
                    {deletingId === item.id ? "Menghapus..." : "✕ Hapus"}
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              {items.length === 0
                ? "Belum ada layanan. Tambahkan layanan pertamamu ♡"
                : "Tidak ada layanan yang cocok dengan pencarianmu."}
            </Text>
          }
          refreshing={refreshing}
          onRefresh={() => load({ showSpinner: false })}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  top: { padding: 20, paddingBottom: 8 },
  searchInput: {
    marginTop: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: COLORS.text,
    fontSize: 14
  },
  chipRow: {
    paddingTop: 10,
    paddingBottom: 4,
    gap: 8
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary
  },
  chipText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: "600"
  },
  chipTextActive: {
    color: COLORS.white
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: -4,
    marginBottom: 13,
    marginRight: 4
  },
  actionPill: {
    backgroundColor: COLORS.lavender,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999
  },
  deletePill: {
    backgroundColor: "#FFE8EF",
    borderColor: "#F9C6D5"
  },
  link: { color: COLORS.primaryDark, fontWeight: "700", fontSize: 12 },
  delete: { color: COLORS.danger, fontWeight: "700", fontSize: 12 },
  empty: { color: COLORS.muted, textAlign: "center", marginTop: 35 },
  error: { color: COLORS.danger, marginBottom: 10 }
});