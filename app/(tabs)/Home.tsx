import { Entypo } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const Home = () => {
  const router = useRouter();
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerText}>
            <Text style={styles.welcomeText}>Welcome to Our Local Store</Text>
            <Text style={styles.subtitle}>Find Amazing products</Text>
          </View>
        </View>
      </View>

      <View style={styles.featureSection}>
        <Text style={styles.Title}>Featured Categories</Text>

{/* --------------------- */}
        <View style={styles.categoryGrid}>
          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => router.push("/")}
          >
            <Entypo name="shopping-bag" size={40} color="#082eee" />
            <Text style={styles.categorytext}>Shop It</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => router.push("/NewArrivals")}
          >
            <Entypo name="star" size={40} color="#082eee" />
            <Text style={styles.categorytext}>New Arrivals</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => router.push("/Orders")}
          >
            <Entypo name="list" size={40} color="#082eee" />
            <Text style={styles.categorytext}>Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.categoryCard}>
            <Entypo name="heart" size={40} color="#082eee" />
            <Text style={styles.categorytext}>Favorites</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.Title}>Why you shope With Us?</Text>
        <View style={[styles.smallcard]}>
          <Entypo name="check" size={24} color="#17e91eb6" />
          <Text style={styles.infoText}>Quality Products </Text>
        </View>
        <View style={[styles.smallcard]}>
          <Entypo name="check" size={24} color="#17e91eb6" />
          <Text style={styles.infoText}>Fast Delivery</Text>
        </View>
        <View style={styles.smallcard}>
          <Entypo name="check" size={24} color="#17e91eb6" />
          <Text style={styles.infoText}>24/7 Customer Support</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>@Harishkumar</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 30,
    backgroundColor: "#082eee",
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  headerText: {
    flex: 1,
  },
  cartIcon: {
    position: "relative",
    padding: 5,
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#ff4444",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#e3f2fd",
    textAlign: "center",
  },
  featureSection: {
    padding: 20,
  },
  Title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categorytext: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginTop: 10,
  },
  infoSection: {
    padding: 20,
  },
  smallcard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    backgroundColor: "#f0f8ff",
    shadowRadius: 2,
    elevation: 1,
  },
  infoText: {
    fontSize: 16,
    color: "#333",
    marginLeft: 15,
  },
  footer: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  footerText: {
    fontSize: 12,
    color: "#666",
  },
});

export default Home;
