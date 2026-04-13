import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  TextInput,
} from "react-native";
import UserCard from "./Component/UserCard";

export default function Userlist() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    getuser();
  }, []);
  async function getuser() {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      console.log(data);
      setUsers(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const onRefresh = async () => {
    setRefreshing(true);
    await getuser();
    setRefreshing(false);
  };

  return (
    <ScrollView>
      {loading ? (
        <ActivityIndicator />
      ) : (
        <ScrollView style={{ flex: 1, backgroundColor: "#f5f7fa" }}>
          <TextInput
            placeholder="Search by name or email"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={{
              backgroundColor: "#fff",
              margin: 12,
              padding: 12,
              borderRadius: 12,
              elevation: 2,
            }}
          />
          <FlatList
            contentContainerStyle={{ paddingBottom: 20 }}
            data={filteredUsers}
            renderItem={({ item }) => (
              <UserCard
                user={item}
                onPress={() => {
                  router.push({
                    pathname: "/userdetails",
                    params: { user: JSON.stringify(item) },
                  });
                }}
              />
            )}
            keyExtractor={(item) => item.id.toString()}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        </ScrollView>
      )}
    </ScrollView>
  );
}
