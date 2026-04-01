import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  ScrollView,
  Modal,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function VendorDetailsScreen({ route, navigation }) {
  const { vendor } = route.params;
  const [modalVisible, setModalVisible] = useState(false);

  const [isFav, setIsFav] = useState(false);

  // Check if already favorite
  useEffect(() => {
    checkFavorite();
  }, []);

  const checkFavorite = async () => {
    const favs = JSON.parse(await AsyncStorage.getItem("favs")) || [];
    const exists = favs.find((item) => item.id === vendor.id);
    // setIsFav(!!exists);
    if (exists) {
      setIsFav(true);
      alert("This vendor is already in your favorites!");
    } else {
      setIsFav(false);
    }
  };

  const toggleFavorite = async () => {
    let favs = JSON.parse(await AsyncStorage.getItem("favs")) || [];

    if (isFav) {
      // remove
      favs = favs.filter((item) => item.id !== vendor.id);
    } else {
      // add
      favs.push(vendor);
    }

    await AsyncStorage.setItem("favs", JSON.stringify(favs));
    setIsFav(!isFav);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{vendor.name}</Text>
        <Text style={styles.description}>{vendor.description}</Text>

        <View style={styles.buttonContainer}>
          <Button
            title="Vendor Contact "
            onPress={() => setModalVisible(true)}
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="View Products"
            onPress={() =>
              navigation.navigate("ProductScreen", { vendorId: vendor.id })
            }
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={isFav ? "Remove from Favorites ❤️" : "Add to Favorites 🤍"}
            onPress={toggleFavorite}
          />
        </View>
      </View>

      {/* Contact modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Contact Vendor</Text>
            <Text style={styles.modalText}>Call us on 08089637195</Text>
            <Button
              style={styles.modalButton}
              title="Close"
              onPress={() => setModalVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  content: {
    flex: 1,
    padding: 16,
    justifyContent: "space-between",
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    color: "#222",
    marginBottom: 14,
  },
  description: {
    fontSize: 16,
    color: "#444",
    lineHeight: 24,
    marginBottom: 28,
  },
  buttonContainer: {
    marginVertical: 8,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#161a17",
  },

  // Modal styles
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalCard: {
    backgroundColor: "#921530",
    borderRadius: 16,
    padding: 20,
    width: "80%",
    maxWidth: 350,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#f0e8e8",
    marginBottom: 8,
  },
  modalText: {
    fontSize: 15,
    color: "#f8efef",
    marginBottom: 16,
  },
  modalButton: {
    backgroundColor: "#161a17",
    paddingVertical: 10,
  },
});
