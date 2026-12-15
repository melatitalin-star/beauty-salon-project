import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS } from "../config";

const rupiah = (n) => "Rp" + Number(n || 0).toLocaleString("id-ID");

export default function ServiceCard({ item, onPress }) {
  const isNonaktif = item.status === "Nonaktif";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed
      ]}
    >
      <View style={styles.icon}>
        <Text style={styles.iconText}>♡</Text>
      </View>

      <View style={{ flex: 1 }}>
        <View style={styles.headerRow}>
          <Text style={styles.name} numberOfLines={1}>
            {item.nama_layanan}
          </Text>
          {isNonaktif && (
            <Text style={styles.inactiveTag}>Nonaktif</Text>
          )}
        </View>

        <Text style={styles.category} numberOfLines={1}>
          {item.kategori} • {item.durasi} menit
        </Text>

        <Text style={styles.price}>{rupiah(item.harga)}</Text>
      </View>

      <View style={styles.arrowWrap}>
        <Text style={styles.arrow}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 11,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 1
  },
  cardPressed: {
    backgroundColor: COLORS.blush,
    borderColor: COLORS.roseAccent
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.lavender,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12
  },
  iconText: { color: COLORS.primary, fontSize: 22, fontWeight: "700" },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  name: {
    color: COLORS.text,
    fontWeight: "800",
    fontSize: 15,
    flexShrink: 1
  },
  inactiveTag: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.danger,
    backgroundColor: "#FFE5EC",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999
  },
  category: { color: COLORS.muted, fontSize: 12, marginTop: 3 },
  price: { color: COLORS.primaryDark, fontWeight: "800", fontSize: 14, marginTop: 5 },
  arrowWrap: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.blush,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6
  },
  arrow: { color: COLORS.primary, fontSize: 22, fontWeight: "700", marginTop: -2 }
});