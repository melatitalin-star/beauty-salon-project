import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../config";

export default function ScreenHeader({ title, subtitle, badge = "✿" }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.title}>{title}</Text>
        {!!badge && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        )}
      </View>
      {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 18 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10
  },
  title: {
    fontSize: 25,
    fontWeight: "800",
    color: COLORS.primaryDark,
    flexShrink: 1
  },
  badge: {
    backgroundColor: COLORS.lavender,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "700"
  },
  subtitle: {
    color: COLORS.muted,
    marginTop: 4,
    lineHeight: 19
  }
});