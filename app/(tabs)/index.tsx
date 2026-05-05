import { Entypo } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../components/Navbar";
import Content from "../Screens/Content";

export default function Index() {
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const navigationView = () => (
    <View style={styles.sidebar}>
      <Text style={styles.sidebarfonts}>Menu</Text>

      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => setDrawerVisible(false)}
      >
        <Entypo name="cross" size={22} color="#f70606ff" />
      </TouchableOpacity>

      {/* menu items */}
      <View style={styles.drawerItems}>
        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => {
            setDrawerVisible(false);
            router.push("/(tabs)/Home");
          }}
        >
          <Entypo name="home" size={24} color="#333" />
          <Text style={styles.drawerItemText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => router.push("/Screens/Contact")}
        >
          <Entypo name="phone" size={24} color="#333" />
          <Text style={styles.drawerItemText}>Contact</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => router.push("/Screens/About")}
        >
          <Entypo name="info" size={24} color="#333" />
          <Text style={styles.drawerItemText}>About</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.drawerItem}
          onPress={() => {
            setDrawerVisible(false);
            router.push("/Screens/settings");
          }}
        >
          <Entypo name="cog" size={24} color="#4c4c4cff" />
          <Text style={styles.drawerItemText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* sidebar */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={drawerVisible}
        onRequestClose={() => setDrawerVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setDrawerVisible(false)}>
          <View style={styles.modalOverlay}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <View style={styles.sidebar}>{navigationView()}</View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onMenuPress={() => setDrawerVisible(true)}
      />

      <View style={styles.content}>
        <Content searchQuery={searchQuery} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Footer</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#082eee",
    // backgroundImage is NOT valid in React Native — removed
  },

  content: {
    flex: 1,
  },

  footer: {
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },

  footerText: {
    textAlign: "center",
    color: "#555",
    fontSize: 13,
  },

  // ── Drawer styles ────────────────────────────────────────────────────────
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },

  sidebar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 260,
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  sidebarfonts: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 10,
  },

  closeButton: {
    position: "absolute",
    top: 14,
    right: 14,
    padding: 6,
  },

  drawerItems: {
    marginTop: 20,
  },

  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomColor: "#eee",
    gap: 14,
  },

  drawerItemText: {
    fontSize: 16,
    color: "#333",
  },
});
