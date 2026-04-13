import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Userdetails() {
  const { user } = useLocalSearchParams();
  const parsedUser = user ? JSON.parse(user) : null;

  if (!parsedUser) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No user data</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f7fa", padding: 16 }}>
      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 12,
          padding: 16,
          elevation: 3,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 12 }}>
          {parsedUser.name}
        </Text>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Ionicons name="mail-outline" size={18} color="#555" />
          <Text style={{ marginLeft: 8 }}>{parsedUser.email}</Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Ionicons name="call-outline" size={18} color="#555" />
          <Text style={{ marginLeft: 8 }}>{parsedUser.phone}</Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <Ionicons name="globe-outline" size={18} color="#555" />
          <Text style={{ marginLeft: 8 }}>{parsedUser.website}</Text>
        </View>

        <Text style={{ marginTop: 12, fontWeight: "bold" }}>Company</Text>
        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}
        >
          <Ionicons name="business-outline" size={18} color="#555" />
          <Text style={{ marginLeft: 8 }}>{parsedUser.company.name}</Text>
        </View>

        <Text style={{ marginTop: 12, fontWeight: "bold" }}>Address</Text>
        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}
        >
          <Ionicons name="location-outline" size={18} color="#555" />
          <Text style={{ marginLeft: 8 }}>
            {parsedUser.address.street}, {parsedUser.address.city}
          </Text>
        </View>
      </View>
    </View>
  );
}
