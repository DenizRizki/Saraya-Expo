import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Dimensions,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <>
        <StatusBar barStyle="light-content" />
        <Stack.Screen options={{ headerShown: false }} />
        <LinearGradient
          colors={["#7E0C10", "#2E0405"]}
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Image
            source={require("../../assets/images/logo-saraya.png")}
            style={{ width: width * 0.4, height: width * 0.4 }}
            resizeMode="contain"
          />
        </LinearGradient>
      </>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" />
      <Stack.Screen options={{ headerShown: false }} />

      <View
        style={{
          position: "absolute",
          top: 0,
          right: -width * 0.1,
          width: width * 1.2,
          height: height * 0.45,
          backgroundColor: "#7E0C10",
          borderBottomLeftRadius: width * 1.5,
          overflow: "hidden",
        }}
      >
        <LinearGradient
          colors={["#530B0D", "#A31D21"]}
          start={{ x: 1, y: 0 }} // Gradasi mulai dari kanan atas
          end={{ x: 0, y: 1 }}
          style={{ flex: 1 }}
        />
      </View>

      {/* Konten Utama */}
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          marginTop: height * 0.1,
        }}
      >
        {/* Lingkaran Logo */}
        <View
          style={{
            elevation: 15,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.3,
            shadowRadius: 10,
            marginBottom: 20,
          }}
        >
          <LinearGradient
            colors={["#A31D21", "#7E0C10"]}
            style={{
              width: 130,
              height: 130,
              borderRadius: 65,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 2,
              borderColor: "#FFF",
            }}
          >
            <Image
              source={require("../../assets/images/logo-saraya.png")}
              style={{ width: 80, height: 80 }}
              resizeMode="contain"
            />
          </LinearGradient>
        </View>

        <Text
          style={{
            fontSize: 32,
            fontWeight: "400",
            letterSpacing: 5,
            color: "#1A1A1A",
          }}
        >
          SARAYA
        </Text>

        <Text
          style={{
            textAlign: "center",
            marginTop: 20,
            fontSize: 16,
            lineHeight: 24,
            color: "#444",
            paddingHorizontal: 50,
          }}
        >
          Master Finance, Earn Rewards,{"\n"}Grow Faster!
        </Text>

        <TouchableOpacity
          activeOpacity={0.8}
          style={{
            backgroundColor: "#C1272D",
            paddingVertical: 16,
            paddingHorizontal: 70,
            borderRadius: 30,
            marginTop: 50,
            elevation: 8,
          }}
          onPress={() => router.push("/explore")}
        >
          <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 16 }}>
            Mulai Sekarang!
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
