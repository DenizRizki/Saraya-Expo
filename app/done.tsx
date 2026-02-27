import { LinearGradient } from "expo-linear-gradient";
import { Stack, useNavigation, useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
    Dimensions,
    Image,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function FinishScreen() {
  const router = useRouter();
  const navigation = useNavigation();

  // Tetap sembunyikan Tab Bar
  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: { display: "none" },
    });
  }, [navigation]);

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="light-content" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* Bagian Atas: Background Merah Melengkung & Ilustrasi */}
      <View style={{ height: height * 0.45, width: width }}>
        <View
          style={{
            position: "absolute",
            width: width * 2, // Dibuat lebar untuk curve yang landai
            height: height * 0.45,
            backgroundColor: "#A31D21",
            borderBottomLeftRadius: width,
            borderBottomRightRadius: width,
            alignSelf: "center",
            overflow: "hidden",
          }}
        >
          <LinearGradient colors={["#7E0C10", "#A31D21"]} style={{ flex: 1 }} />
        </View>

        {/* Gambar Ilustrasi Orang Berselebrasi */}
        <View
          style={{ flex: 1, justifyContent: "flex-end", alignItems: "center" }}
        >
          <Image
            source={require("../assets/images/dance.png")} // Pastikan nama file sesuai
            style={{
              width: width * 0.85,
              height: height * 0.35,
              marginBottom: -20, // Agar gambar terlihat 'menapak' di area putih
            }}
            resizeMode="contain"
          />
        </View>
      </View>

      {/* Konten Teks */}
      <View
        style={{
          flex: 1,
          alignItems: "center",
          paddingHorizontal: 30,
          paddingTop: 40,
        }}
      >
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            color: "#C1272D",
            marginBottom: 20,
          }}
        >
          Congratulations!
        </Text>

        <Text
          style={{
            textAlign: "center",
            fontSize: 16,
            color: "#333",
            lineHeight: 24,
            fontWeight: "500",
          }}
        >
          Terima kasih sudah mengisi survei.
        </Text>

        <Text
          style={{
            textAlign: "center",
            fontSize: 16,
            color: "#333",
            lineHeight: 24,
            fontWeight: "500",
            marginBottom: 60,
          }}
        >
          Mulai belajar dan raih hadiah untuk berkembang lebih cepat!
        </Text>

        {/* Footer Text & Button */}
        <View style={{ position: "absolute", bottom: 50, width: width }}>
          <Text
            style={{
              textAlign: "center",
              color: "#888",
              fontSize: 14,
              marginBottom: 20,
            }}
          >
            Rekomendasi kelas untuk kamu sudah siap
          </Text>

          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#C1272D",
              marginHorizontal: 40,
              paddingVertical: 15,
              borderRadius: 30,
              alignItems: "center",
              elevation: 5,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            }}
            onPress={() => router.push("/home")}
          >
            <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 18 }}>
              Belajar Sekarang!
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
