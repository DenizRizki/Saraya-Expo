import { Stack, useNavigation, useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
    Dimensions,
    Image,
    KeyboardAvoidingView,
    Platform,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function BusinessScreen() {
  const router = useRouter();
  const navigation = useNavigation();

  // Sembunyikan Bottom Tab Bar
  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: { display: "none" },
    });
  }, [navigation]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <View style={{ flex: 1, alignItems: "center", paddingVertical: 60 }}>
        {/* Logo Lingkaran Kecil di Atas */}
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
            marginBottom: 60,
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
              fontSize: 22,
              color: "#555",
              textAlign: "left",
              fontWeight: "400",
            }}
          >
            Nama bisnis kamu apa?
          </Text>
        </View>

        {/* Input Nama Bisnis */}
        <View style={{ width: "85%" }}>
          <TextInput
            placeholder="Nama Bisnis"
            placeholderTextColor="#CCC"
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 15,
              borderWidth: 1,
              borderColor: "#EEE",
              fontSize: 16,
              elevation: 2,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 2,
            }}
          />
        </View>

        {/* Tombol Lanjut di Bagian Bawah */}
        <View
          style={{
            position: "absolute",
            bottom: 50,
            width: "85%",
          }}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#C1272D",
              paddingVertical: 15,
              borderRadius: 25,
              alignItems: "center",
              elevation: 5,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.25,
              shadowRadius: 3.84,
            }}
            onPress={() => router.push("/major")}
          >
            <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 18 }}>
              Lanjut
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
