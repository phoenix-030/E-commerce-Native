import React from "react";
import { ScrollView, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function About() {
  const router = useRouter();
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>About Our App</Text>

      <Text style={styles.text}>
        Welcome to our Shopping App — your smart and simple destination
        for discovering the best products at the best prices.
      </Text>

      <Text style={styles.subtitle}>Our Mission</Text>
      <Text style={styles.text}>
        To make online shopping fast, secure, and convenient for everyone.
      </Text>

      <Text style={styles.subtitle}>Why Choose Us</Text>
      <Text style={styles.text}>
        • Easy navigation{"\n"}
        • Secure checkout{"\n"}
        • Smart search system{"\n"}
        • Quality products
      </Text>

      <TouchableOpacity style={styles.goback} onPress={() => router.back()}>
        <Text style={styles.gobackText}>Go Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    display: "flex",
    backgroundColor: "#fff",
    
  },
  title: {
    paddingTop: 80,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
        textAlign: "center",

  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 15,
        textAlign: "center",

  },
  text: {
    fontSize: 16,
    marginTop: 5,
    lineHeight: 22,
        textAlign: "center",

  },
  goback: {
    marginTop: 30,
    paddingVertical: 12,
    backgroundColor: "#082eee",
    borderRadius: 8,
    alignItems: "center",
  },
  gobackText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});