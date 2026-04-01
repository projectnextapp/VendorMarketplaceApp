import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function FavoriteScreen() {
  const [favs, setFavs] = useState([]);

  const loadFavs = async () => {
    const data = JSON.parse(await AsyncStorage.getItem("favs")) || [];
    setFavs(data);
  };

  useEffect(() => {
    loadFavs();
  }, []);

  if (favs.length === 0) {
    return <Text style={styles.emptyText}>No favorites yet ❤️</Text>;
  }

  return (
    <View style={styles.container}>
    <FlatList
      data={favs}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.listContainer}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>
      )}
    />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 30,
    backgroundColor: "#e5ebf0",
    flex: 1,
  },
  emptyText: {
    padding: 20,
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    fontStyle: "italic",
  },
  listContainer: {
    padding: 12,
    backgroundColor: "#f8f9fa",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginVertical: 6,
    marginHorizontal: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    flex: 1,
  },
  category: {
    fontSize: 14,
    color: "#666",
  },
});