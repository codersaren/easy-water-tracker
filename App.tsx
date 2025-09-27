import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Button, Alert, Pressable } from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";
import AsyncStorage from "@react-native-async-storage/async-storage";

type DayData = { dateISO: string; vasos: number; entries: number[] };
const STORAGE_KEY = "water-tracker-dataV1";

const todayISO = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export default function App() {
  const [day, setDay] = useState<DayData>({
    dateISO: todayISO(),
    vasos: 0,
    entries: [],
  });
  const [loaded, setLoaded] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // OBJETIVOS:

  const objetivoML = 2000;
  const consumidoML = day.vasos * 250;
  const progress = Math.min(consumidoML / objetivoML, 1);

  // CARGAR DATOS

  useEffect(() => {
    (async () => {
      try {
        const rawData = await AsyncStorage.getItem(STORAGE_KEY);
        if (rawData) {
          const parsed: DayData = JSON.parse(rawData);
          setDay(
            parsed.dateISO === todayISO()
              ? parsed
              : { dateISO: todayISO(), vasos: 0, entries: [] }
          );
        }
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  // GUARDAR DATOS

  useEffect(() => {
    if (loaded)
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(day)).catch(() => {});
  }, [day, loaded]);

  // AUTO RESET

  useEffect(() => {
    const id = setInterval(() => {
      setDay((prev) =>
        prev.dateISO !== todayISO()
          ? { dateISO: todayISO(), vasos: 0, entries: [] }
          : prev
      );
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  // AGREGAR VASO

  const addVaso = async () => {
    setDay((prev) => ({
      ...prev,
      vasos: prev.vasos + 1,
      entries: [...prev.entries, Date.now()],
    }));
    Haptics.selectionAsync();
  };

  // DESHACER VASO

  const undo = async () => {
    setDay((prev) => {
      if (prev.vasos <= 0) return prev;
      const nextEntries = prev.entries.slice(0, -1);
      return {
        ...prev,
        vasos: Math.max(prev.vasos - 1, 0),
        entries: nextEntries,
      };
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  if (!loaded) {
    return (
      <SafeAreaProvider style={styles.header}>
        <Text>Cargando...</Text>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider style={styles.container}>
      <Text style={styles.header}>Agua de Hoy:</Text>

      <View style={{ alignItems: "center", marginBottom: 10 }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>
          {(consumidoML / 1000).toFixed(2)}L / {(objetivoML / 1000).toFixed(2)}L
        </Text>
      </View>

      <View
        style={{
          height: 10,
          borderRadius: 999,
          backgroundColor: "#E5E7EB",
          overflow: "hidden",
          marginTop: 8,
        }}
      >
        <View
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            backgroundColor: "#34C759",
          }}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.amount}>{day.vasos}</Text>
        <Text style={styles.subtle}>Vasos</Text>
      </View>

      <Pressable
        onPress={addVaso}
        onLongPress={undo}
        style={({ pressed }: { pressed: boolean }) => [
          styles.circleBtn,
          { backgroundColor: pressed ? "#0A7AF0" : "#0A84FF" },
        ]}
      >
        <Text style={styles.plus}>+</Text>
      </Pressable>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },
  card: { alignItems: "center", padding: 20 },
  amount: { fontSize: 56, fontWeight: "800" },
  subtle: { color: "#6B7280", marginTop: 4, fontSize: 14 },
  bigBtnText: { color: "#fff", fontSize: 18, fontWeight: "700" },
  hint: { color: "#ECF4FF", fontSize: 12, marginTop: 4 },
  circleBtn: {
    marginTop: 20,
    width: 220,
    height: 220,
    borderRadius: 110,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  plus: { color: "#fff", fontSize: 88, lineHeight: 88, fontWeight: "700" },
});
