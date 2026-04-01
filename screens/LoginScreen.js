import React, { useState } from "react";
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient"; // for Expo

// 🟩 Green‑based 3‑color palette (brand = green)
const COLORS = {
  primary: "#4CAF50", // main green brand
  secondary: "#7c610f", // warm accent (gold/yellow)
  background: "#F1F8E9", // light green‑tint background
};

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const stored = await AsyncStorage.getItem("user");
      if (!stored) {
        alert("No registered user found. Please sign up.");

        return;
      }
      const userData = JSON.parse(stored);
      const correctEmail = userData.email;
      const correctPassword = userData.password;

      if (email === correctEmail && password === correctPassword) {
        await AsyncStorage.setItem("isLoggedIn", "true");
        navigation.replace("Main");
      } else {
        alert("Incorrect email or password.");
      }
    } catch (err) {
      console.log(err);
      alert("Login error, please try again.");
    }
  };

  return (
    <View style={styles.container}>
      {/* Title / logo area */}
      <Text style={styles.title}>Welcome</Text>

      {/* Email input */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholderTextColor="#888"
        />
      </View>

      {/* Password input */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          placeholderTextColor="#888"
        />
      </View>

      {/* Login button */}
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      {/* Go to Signup */}
      <TouchableOpacity
        style={styles.signupButton}
        onPress={() => navigation.navigate("Signup")}
      >
        <Text style={styles.signupText}>Go to Signup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 32,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  input: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: "#222",
    borderRadius: 12,
  },
  loginButton: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  signupButton: {
    marginTop: 16,
    paddingVertical: 8,
  },
  signupText: {
    color: COLORS.secondary,
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
