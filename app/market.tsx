import { Stack, useNavigation, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function MajorScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const [selectedMajor, setSelectedMajor] = useState("Manajemen Keuangan");

  // Daftar kategori sesuai gambar
  const majors = [
    "Manajemen Keuangan",
    "Pemasaran",
    "Oprasional",
    "Modal Usaha",
    "Lainnya",
  ];

  // Sembunyikan Bottom Tab Bar
  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: { display: "none" },
    });
  }, [navigation]);

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingVertical: 60 }}
      >
        {/* Logo Lingkaran Kecil */}
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: "#A31D21",
            justifyContent: "center",
            alignItems: "center",
            elevation: 5,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            marginBottom: 40,
          }}
        >
          <Image
            source={require("../assets/images/logo-saraya.png")}
            style={{ width: 50, height: 50 }}
            resizeMode="contain"
          />
        </View>

        {/* Teks Pertanyaan */}
        <View style={{ width: "85%", marginBottom: 30 }}>
          <Text
            style={{
              fontSize: 20,
              color: "#666",
              textAlign: "left",
              fontWeight: "400",
            }}
          >
            Apa tantangan terbesar yang Anda hadapi saat ini dalam membangun
            bisnis?
          </Text>
        </View>

        {/* Daftar Pilihan Major */}
        <View style={{ width: "85%" }}>
          {majors.map((item) => (
            <TouchableOpacity
              key={item}
              activeOpacity={0.7}
              onPress={() => setSelectedMajor(item)}
              style={{
                backgroundColor: selectedMajor === item ? "#D32F2F" : "#FFF",
                paddingVertical: 15,
                borderRadius: 15,
                marginBottom: 15,
                alignItems: "center",
                borderWidth: selectedMajor === item ? 0 : 1,
                borderColor: "#EEE",
                elevation: 3,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
              }}
            >
              <Text
                style={{
                  color: selectedMajor === item ? "#FFF" : "#666",
                  fontSize: 16,
                  fontWeight: "500",
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tombol Lanjut */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={{
            backgroundColor: "#C1272D",
            width: "85%",
            paddingVertical: 15,
            borderRadius: 25,
            alignItems: "center",
            marginTop: 20,
            marginBottom: 40,
            elevation: 5,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.25,
            shadowRadius: 3.84,
          }}
          onPress={() => router.push("/company")}
        >
          <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 18 }}>
            Lanjut
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
