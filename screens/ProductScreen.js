import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import API from "../services/api";

export default function ProductScreen({ route }) {
  const { vendorId } = route.params;
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get(`/products?vendorId=${vendorId}`).then((res) => {
      setProducts(res.data);
    });
  }, []);

  return (
    <View style={styles.ProductContainer}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₦{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ProductContainer: {
    paddingTop: 20,
    backgroundColor: "#f8f9fa",
  },
  listContainer: {
    padding: 12,
    backgroundColor: "#f8f9fa",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    flex: 1,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4CAF50",
  },
});
