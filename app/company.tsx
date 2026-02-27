import { LinearGradient } from "expo-linear-gradient";
import { Stack, useNavigation, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Dimensions,
    FlatList,
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

// Data untuk Grid Topik
const TOPICS = [
  {
    id: "1",
    title: "Kelola Keuangan",
    image: require("../assets/images/kelola-keuangan.png"),
  },
  {
    id: "2",
    title: "Akses Modal",
    image: require("../assets/images/akses-modal.png"),
  },
  {
    id: "3",
    title: "Investasi",
    image: require("../assets/images/investasi.png"),
  },
  {
    id: "4",
    title: "Tabungan",
    image: require("../assets/images/tabungan.png"),
  },
  {
    id: "5",
    title: "Kelola Arus Kas",
    image: require("../assets/images/arus-kas.png"),
  },
  {
    id: "6",
    title: "Perencanaan Pajak",
    image: require("../assets/images/pajak.png"),
  },
  {
    id: "7",
    title: "Asuransi Bisnis",
    image: require("../assets/images/asuransi.png"),
  },
  {
    id: "8",
    title: "Menyusun anggaran Bisnis",
    image: require("../assets/images/anggaran.png"),
  },
  {
    id: "9",
    title: "Perencanaan Ekspansi",
    image: require("../assets/images/ekspansi.png"),
  },
  {
    id: "10",
    title: "Pemasaran Konten",
    image: require("../assets/images/pemasaran.png"),
  },
  {
    id: "11",
    title: "Strategi KOL",
    image: require("../assets/images/kol.png"),
  },
  {
    id: "12",
    title: "Pemasaran Digital",
    image: require("../assets/images/digital.png"),
  },
];

export default function CompanyScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    navigation.getParent()?.setOptions({ tabBarStyle: { display: "none" } });
  }, [navigation]);

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      if (selectedIds.length < 3) {
        setSelectedIds([...selectedIds, id]);
      }
    }
  };

  const renderItem = ({ item }: { item: (typeof TOPICS)[0] }) => {
    const isSelected = selectedIds.includes(item.id);
    return (
      <TouchableOpacity
        onPress={() => toggleSelect(item.id)}
        activeOpacity={0.9}
        style={{ width: "45%", margin: "2.5%", height: 140 }}
      >
        <LinearGradient
          colors={isSelected ? ["#7E0C10", "#A31D21"] : ["#A31D21", "#530B0D"]}
          style={{
            flex: 1,
            borderRadius: 20,
            padding: 10,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: isSelected ? 3 : 0,
            borderColor: "#FFD700",
            elevation: 5,
          }}
        >
          <Image
            source={item.image}
            style={{ width: 70, height: 70 }}
            resizeMode="contain"
          />
          <Text
            style={{
              color: "#FFF",
              fontSize: 12,
              textAlign: "center",
              marginTop: 8,
              fontWeight: "bold",
            }}
          >
            {item.title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <Stack.Screen options={{ headerShown: false }} />

      <FlatList
        data={TOPICS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 100 }}
        ListHeaderComponent={
          <View
            style={{ alignItems: "center", marginTop: 40, marginBottom: 20 }}
          >
            <Image
              source={require("../assets/images/logo-saraya.png")}
              style={{ width: 80, height: 80 }}
            />
            <Text
              style={{
                fontSize: 16,
                color: "#666",
                textAlign: "center",
                marginTop: 20,
                paddingHorizontal: 30,
              }}
            >
              Apa jenis topik edukasi yang paling Anda butuhkan?
            </Text>
            <Text style={{ fontSize: 14, color: "#999", marginTop: 10 }}>
              Pilih 3
            </Text>
          </View>
        }
      />

      {/* Tombol Lanjut Floating */}
      <View
        style={{
          position: "absolute",
          bottom: 30,
          width: "100%",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: "#C1272D",
            width: "85%",
            paddingVertical: 15,
            borderRadius: 25,
            alignItems: "center",
            elevation: 5,
          }}
          onPress={() => router.push("/skill")}
        >
          <Text style={{ color: "#FFF", fontWeight: "bold", fontSize: 18 }}>
            Lanjut
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
