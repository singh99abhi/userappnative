import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

export default function UserCard({ user, onPress }) {
  return (
    <Pressable onPress={onPress} android_ripple={{ color: "#ddd" }}>
      <View
        style={{
          backgroundColor: "#fff",
          marginHorizontal: 12,
          marginVertical: 6,
          padding: 14,
          borderRadius: 12,
          elevation: 3,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>{user.name}</Text>

        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 6 }}
        >
          <Ionicons name="mail-outline" size={16} color="#555" />
          <Text style={{ marginLeft: 6 }}>{user.email}</Text>
        </View>

        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}
        >
          <Ionicons name="call-outline" size={16} color="#777" />
          <Text style={{ marginLeft: 6 }}>{user.phone}</Text>
        </View>

        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 4 }}
        >
          <Ionicons name="business-outline" size={16} color="#999" />
          <Text style={{ marginLeft: 6 }}>{user.company?.name}</Text>
        </View>
      </View>
    </Pressable>
  );
}
