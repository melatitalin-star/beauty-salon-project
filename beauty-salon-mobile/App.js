import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { AuthProvider, useAuth } from "./src/contexts/AuthContext";
import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import ServicesScreen from "./src/screens/ServicesScreen";
import DetailScreen from "./src/screens/DetailScreen";
import ServiceFormScreen from "./src/screens/ServiceFormScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { COLORS } from "./src/config";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primaryDark,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 68,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: COLORS.white,
          borderTopWidth: 1.5,
          borderTopColor: COLORS.border,
          elevation: 8,
          shadowColor: COLORS.primary,
          shadowOpacity: 0.08,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: -3 }
        },
        tabBarLabelStyle: {
          fontWeight: "700",
          fontSize: 11.5,
          marginTop: 2
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName = "heart-outline";

          if (route.name === "Beranda") {
            iconName = focused ? "sparkles" : "sparkles-outline";
          } else if (route.name === "Layanan") {
            iconName = focused ? "flower" : "flower-outline";
          } else if (route.name === "Profil") {
            iconName = focused ? "heart" : "heart-outline";
          }

          return (
            <View style={[styles.iconPill, focused && styles.iconPillActive]}>
              <Ionicons name={iconName} size={22} color={color} />
            </View>
          );
        }
      })}
    >
      <Tab.Screen name="Beranda" component={DashboardScreen} />
      <Tab.Screen name="Layanan" component={ServicesScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={styles.splash}>
        <View style={styles.splashBadge}>
          <Ionicons name="sparkles" size={26} color={COLORS.primary} />
        </View>
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={{ marginTop: 14 }}
        />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: COLORS.primaryDark,
          headerTitleStyle: { fontWeight: "700", fontSize: 17 },
          headerStyle: { backgroundColor: COLORS.background },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: COLORS.background }
        }}
      >
        {!user ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="Utama"
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="DetailLayanan"
              component={DetailScreen}
              options={{ title: "Detail Layanan" }}
            />
            <Stack.Screen
              name="FormLayanan"
              component={ServiceFormScreen}
              options={({ route }) => ({
                title:
                  route.params?.mode === "edit"
                    ? "Edit Layanan"
                    : "Tambah Layanan"
              })}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center"
  },
  splashBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.lavender,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center"
  },
  iconPill: {
    width: 44,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center"
  },
  iconPillActive: {
    backgroundColor: COLORS.lavender
  }
});