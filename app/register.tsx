import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, useNavigation, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function RegisterScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Sembunyikan Bottom Tab Bar
  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: { display: "none" },
    });
  }, [navigation]);

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        paddingVertical: 40,
      }}
    >
      <Stack.Screen options={{ headerShown: false }} />

      {/* Logo Lingkaran */}
      <LinearGradient
        colors={["#A31D21", "#7E0C10"]}
        style={{
          width: 90,
          height: 90,
          borderRadius: 45,
          justifyContent: "center",
          alignItems: "center",
          elevation: 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          marginBottom: 15,
        }}
      >
        <Image
          source={require("../assets/images/logo-saraya.png")}
          style={{ width: 55, height: 55 }}
          resizeMode="contain"
        />
      </LinearGradient>

      <Text
        style={{
          fontSize: 32,
          fontWeight: "400",
          color: "#555",
          marginBottom: 25,
        }}
      >
        Sign Up
      </Text>

      <View style={{ width: "85%" }}>
        <Text style={{ fontSize: 18, color: "#777", marginBottom: 15 }}>
          Daftar akun Anda
        </Text>

        {/* Input Nama */}
        <TextInput placeholder="Nama" style={inputStyle} />

        {/* Input Username */}
        <TextInput placeholder="Username" style={inputStyle} />

        {/* Input Email */}
        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          style={inputStyle}
        />

        {/* Input Password */}
        <View style={passwordContainerStyle}>
          <TextInput
            placeholder="Password"
            secureTextEntry={!passwordVisible}
            style={{ flex: 1, paddingVertical: 12 }}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Ionicons
              name={passwordVisible ? "eye-off-outline" : "eye-outline"}
              size={22}
              color="#CCC"
            />
          </TouchableOpacity>
        </View>

        {/* Tombol Daftar -> Ke Welcome */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={{
            backgroundColor: "#C1272D",
            padding: 15,
            borderRadius: 25,
            alignItems: "center",
            elevation: 4,
            marginTop: 10,
          }}
          onPress={() => router.push("/welcome")}
        >
          <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 18 }}>
            Daftar
          </Text>
        </TouchableOpacity>

        <Text
          style={{ textAlign: "center", marginVertical: 15, color: "#888" }}
        >
          atau
        </Text>

        {/* Daftar dengan Google -> Ke Welcome */}
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 12,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: "#DDD",
            justifyContent: "center",
            marginBottom: 20,
          }}
          onPress={() => router.push("/welcome")}
        >
          <Ionicons
            name="logo-google"
            size={20}
            color="#EA4335"
            style={{ marginRight: 10 }}
          />
          <Text style={{ color: "#555", fontWeight: "500" }}>
            Daftar dengan Google
          </Text>
        </TouchableOpacity>

        {/* Link Masuk -> Kembali ke Login (Explore) */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 10,
          }}
        >
          <Text style={{ color: "#888" }}>Sudah punya akun? </Text>
          <TouchableOpacity onPress={() => router.push("/explore")}>
            <Text style={{ color: "#2E59B2", fontWeight: "bold" }}>Masuk</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

// Helper Styles untuk kerapihan kode
const inputStyle = {
  backgroundColor: "#fff",
  padding: 12,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "#EEE",
  marginBottom: 12,
  elevation: 2,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
};

const passwordContainerStyle = {
  flexDirection: "row" as const,
  alignItems: "center" as const,
  backgroundColor: "#fff",
  paddingHorizontal: 12,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "#EEE",
  marginBottom: 20,
  elevation: 2,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.1,
  shadowRadius: 2,
};
