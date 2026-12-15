import React, { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";
import ScreenHeader from "../components/ScreenHeader";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";
import { getLayananById, tambahLayanan, ubahLayanan } from "../services/api";
import { COLORS } from "../config";

const empty = {
  nama_layanan: "",
  kategori: "",
  deskripsi: "",
  harga: "",
  durasi: "",
  status: "Aktif"
};

export default function ServiceFormScreen({ route, navigation }) {
  const mode = route.params?.mode || "tambah";
  const id = route.params?.id;
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const update = (key, value) => {
    if (error) setError("");
    setForm((old) => ({ ...old, [key]: value }));
  };

  useEffect(() => {
    if (mode === "edit" && id) {
      setLoading(true);
      setError("");
      getLayananById(id)
        .then((data) =>
          setForm({
            nama_layanan: data.nama_layanan || "",
            kategori: data.kategori || "",
            deskripsi: data.deskripsi || "",
            harga: data.harga != null ? String(data.harga) : "",
            durasi: data.durasi != null ? String(data.durasi) : "",
            status: data.status === "Nonaktif" ? "Nonaktif" : "Aktif"
          })
        )
        .catch((e) => setError(e.message))
        .finally(() => setLoading(false));
    }
  }, [mode, id]);

  async function simpan() {
    const hargaNum = Number(form.harga);
    const durasiNum = Number(form.durasi);

    if (
      !form.nama_layanan.trim() ||
      !form.kategori.trim() ||
      !form.deskripsi.trim() ||
      !String(form.harga).trim() ||
      !String(form.durasi).trim() ||
      !Number.isFinite(hargaNum) ||
      hargaNum <= 0 ||
      !Number.isFinite(durasiNum) ||
      durasiNum <= 0
    ) {
      Alert.alert(
        "Data belum lengkap",
        "Isi semua kolom. Harga dan durasi harus berupa angka lebih dari nol."
      );
      return;
    }

    setSaving(true);
    setError("");
    try {
      const payload = {
        nama_layanan: form.nama_layanan.trim(),
        kategori: form.kategori.trim(),
        deskripsi: form.deskripsi.trim(),
        harga: hargaNum,
        durasi: durasiNum,
        status: form.status === "Nonaktif" ? "Nonaktif" : "Aktif"
      };

      if (mode === "edit") {
        await ubahLayanan(id, payload);
        Alert.alert("Berhasil ♡", "Layanan berhasil diperbarui.", [
          { text: "OK", onPress: () => navigation.goBack() }
        ]);
      } else {
        await tambahLayanan(payload);
        Alert.alert("Berhasil ♡", "Layanan baru berhasil ditambahkan.", [
          { text: "OK", onPress: () => navigation.goBack() }
        ]);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.page}
        contentContainerStyle={{ padding: 20, paddingBottom: 36 }}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          title={mode === "edit" ? "Edit Layanan" : "Tambah Layanan"}
          subtitle="Lengkapi informasi layanan salon cantikmu ♡"
          badge={mode === "edit" ? "✎ Edit" : "+ Baru"}
        />

        {loading ? (
          <CustomButton title="Memuat data..." disabled />
        ) : (
          <>
            <CustomInput
              label="Nama layanan"
              value={form.nama_layanan}
              onChangeText={(v) => update("nama_layanan", v)}
              placeholder="Contoh: Hair Spa & Creambath"
            />
            <CustomInput
              label="Kategori"
              value={form.kategori}
              onChangeText={(v) => update("kategori", v)}
              placeholder="Contoh: Perawatan Rambut"
            />
            <CustomInput
              label="Deskripsi"
              value={form.deskripsi}
              onChangeText={(v) => update("deskripsi", v)}
              placeholder="Deskripsi perawatan"
              multiline
            />
            <CustomInput
              label="Harga (Rp)"
              value={form.harga}
              onChangeText={(v) => update("harga", v)}
              placeholder="150000"
              keyboardType="numeric"
            />
            <CustomInput
              label="Durasi (menit)"
              value={form.durasi}
              onChangeText={(v) => update("durasi", v)}
              placeholder="60"
              keyboardType="numeric"
            />

            <Text style={styles.label}>Status Layanan</Text>
            <View style={styles.statusRow}>
              {["Aktif", "Nonaktif"].map((st) => {
                const aktif = form.status === st;
                return (
                  <Pressable
                    key={st}
                    onPress={() => update("status", st)}
                    style={[styles.statusBtn, aktif && styles.statusBtnActive]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        aktif && styles.statusTextActive
                      ]}
                    >
                      {st === "Aktif" ? "♡ Aktif" : "Nonaktif"}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {!!error && <Text style={styles.error}>{error}</Text>}

            <CustomButton
              title={mode === "edit" ? "Simpan Perubahan ♡" : "Simpan Layanan ♡"}
              onPress={simpan}
              loading={saving}
              disabled={saving}
            />
            <CustomButton
              title="Batal"
              variant="secondary"
              disabled={saving}
              onPress={() => navigation.goBack()}
            />
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: COLORS.background },
  label: {
    color: COLORS.primaryDark,
    fontWeight: "700",
    fontSize: 13,
    marginBottom: 8,
    marginTop: 4
  },
  statusRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18
  },
  statusBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    alignItems: "center"
  },
  statusBtnActive: {
    backgroundColor: COLORS.lavender,
    borderColor: COLORS.primary
  },
  statusText: {
    color: COLORS.muted,
    fontWeight: "600",
    fontSize: 14
  },
  statusTextActive: {
    color: COLORS.primaryDark,
    fontWeight: "700"
  },
  error: { color: COLORS.danger, marginBottom: 10 }
});