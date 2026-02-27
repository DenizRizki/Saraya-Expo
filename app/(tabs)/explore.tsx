import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, useNavigation, useRouter } from "expo-router"; // Tambah useNavigation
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

export default function SignInScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Efek untuk menyembunyikan Bottom Tab Bar khusus di halaman ini
  useEffect(() => {
    navigation.getParent()?.setOptions({
      tabBarStyle: { display: "none" },
    });
    return () =>
      navigation.getParent()?.setOptions({
        tabBarStyle: undefined, // Munculkan kembali saat pindah halaman
      });
  }, [navigation]);

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        paddingVertical: 50,
      }}
    >
      {/* Menghilangkan Header Atas */}
      <Stack.Screen options={{ headerShown: false }} />

      {/* Logo Lingkaran Kecil */}
      <LinearGradient
        colors={["#A31D21", "#7E0C10"]}
        style={{
          width: 100,
          height: 100,
          borderRadius: 50,
          justifyContent: "center",
          alignItems: "center",
          elevation: 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
          marginBottom: 20,
        }}
      >
        <Image
          source={require("../../assets/images/logo-saraya.png")}
          style={{ width: 60, height: 60 }}
          resizeMode="contain"
        />
      </LinearGradient>

      <Text
        style={{
          fontSize: 32,
          fontWeight: "400",
          color: "#555",
          marginBottom: 30,
        }}
      >
        Sign In
      </Text>

      <View style={{ width: "85%" }}>
        <Text style={{ fontSize: 18, color: "#777", marginBottom: 15 }}>
          Masuk ke akun Anda
        </Text>

        <TextInput
          placeholder="Email"
          style={{
            backgroundColor: "#fff",
            padding: 15,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: "#DDD",
            marginBottom: 15,
            elevation: 2,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#fff",
            paddingHorizontal: 15,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: "#DDD",
            elevation: 2,
          }}
        >
          <TextInput
            placeholder="Password"
            secureTextEntry={!passwordVisible}
            style={{ flex: 1, paddingVertical: 15 }}
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Ionicons
              name={passwordVisible ? "eye-off-outline" : "eye-outline"}
              size={24}
              color="#CCC"
            />
          </TouchableOpacity>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 10,
            marginBottom: 30,
          }}
        >
          <Text style={{ color: "#888" }}>Ingat saya</Text>
          <TouchableOpacity>
            <Text style={{ color: "#2E59B2", fontWeight: "bold" }}>
              Lupa password?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tombol Masuk -> Sementara Tidak Berfungsi */}
        <TouchableOpacity
          activeOpacity={0.7}
          style={{
            backgroundColor: "#C1272D",
            padding: 15,
            borderRadius: 25,
            alignItems: "center",
            elevation: 4,
          }}
          onPress={() => {}} // Kosong sesuai permintaan
        >
          <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 18 }}>
            Masuk
          </Text>
        </TouchableOpacity>

        <Text
          style={{ textAlign: "center", marginVertical: 20, color: "#888" }}
        >
          atau
        </Text>

        {/* Social Login -> Sementara Tidak Berfungsi */}
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 12,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: "#DDD",
            marginBottom: 10,
            justifyContent: "center",
          }}
          onPress={() => {}} // Kosong sesuai permintaan
        >
          <Ionicons
            name="logo-google"
            size={20}
            color="#EA4335"
            style={{ marginRight: 10 }}
          />
          <Text style={{ color: "#555" }}>Masuk dengan Google</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            padding: 12,
            borderRadius: 15,
            borderWidth: 1,
            borderColor: "#DDD",
            justifyContent: "center",
          }}
          onPress={() => {}} // Kosong sesuai permintaan
        >
          <Ionicons
            name="logo-facebook"
            size={22}
            color="#1877F2"
            style={{ marginRight: 10 }}
          />
          <Text style={{ color: "#555" }}>Masuk dengan Facebook</Text>
        </TouchableOpacity>

        {/* Daftar -> Berfungsi ke Register */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 30,
          }}
        >
          <Text style={{ color: "#888" }}>Belum punya akun? </Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={{ color: "#2E59B2", fontWeight: "bold" }}>Daftar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
