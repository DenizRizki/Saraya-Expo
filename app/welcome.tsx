import { Stack, useNavigation, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Dimensions, Image, Text, TouchableOpacity, View } from "react-native";

const { width, height } = Dimensions.get("window");

export default function WelcomeUserScreen() {
  const router = useRouter();
  const navigation = useNavigation();

  // Pastikan Bottom Tab tetap hilang di halaman ucapan selamat ini
  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: { display: "none" },
    });
  }, [navigation]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Stack.Screen options={{ headerShown: false }} />

      {/* Logo Saraya */}
      <View style={{ marginBottom: 40, alignItems: "center" }}>
        <Image
          source={require("../assets/images/logo-saraya.png")}
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: "#A31D21", // Fallback color jika gambar transparan
          }}
          resizeMode="contain"
        />
        <Text
          style={{
            fontSize: 32,
            fontWeight: "400",
            marginTop: 10,
            letterSpacing: 4,
            color: "#1A1A1A",
          }}
        >
          SARAYA
        </Text>
      </View>

      {/* Teks Sambutan */}
      <View style={{ width: "85%", alignItems: "center" }}>
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
            textAlign: "center",
            color: "#1A1A1A",
            marginBottom: 20,
          }}
        >
          Selamat datang di Saraya, Gloria
        </Text>

        <Text
          style={{
            textAlign: "center",
            fontSize: 16,
            color: "#777",
            lineHeight: 24,
            paddingHorizontal: 20,
            marginBottom: 50,
          }}
        >
          Mari kita mulai untuk mempersiapkan konten pilihan sesuai dengan
          kebutuhan kamu!
        </Text>

        {/* Tombol Utama -> Ke Business */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={{
            backgroundColor: "#C1272D",
            width: "100%",
            paddingVertical: 15,
            borderRadius: 25,
            alignItems: "center",
            elevation: 5,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
          }}
          onPress={() => router.push("/business")}
        >
          <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 18 }}>
            Mulai Sekarang!
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
