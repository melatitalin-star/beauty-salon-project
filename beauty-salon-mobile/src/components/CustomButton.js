import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { COLORS } from "../config";

export default function CustomButton({
  title,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false
}) {
  const secondary = variant === "secondary";
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondary,
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled
      ]}
    >
      {loading ? (
        <ActivityIndicator color={secondary ? COLORS.primary : COLORS.white} />
      ) : (
        <Text style={[styles.text, secondary && styles.secondaryText]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 16,
    alignItems: "center",
    marginVertical: 5,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 2
  },
  secondary: {
    backgroundColor: COLORS.lavender,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    shadowOpacity: 0,
    elevation: 0
  },
  pressed: {
    transform: [{ scale: 0.985 }],
    opacity: 0.9
  },
  disabled: {
    opacity: 0.55
  },
  text: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 15
  },
  secondaryText: {
    color: COLORS.primaryDark
  }
});