import { Entypo, Ionicons } from "@expo/vector-icons";
import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useCart } from "../context/CartContext";

interface NavbarProps {
  onMenuPress: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const Navbar = ({ onMenuPress, searchQuery, onSearchChange }: NavbarProps) => {
  const { CartCount } = useCart();

  console.log("Navbar: Current cart count:", CartCount());

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
          <Entypo name="menu" size={24} color="#ea0c0cff" />
        </TouchableOpacity>

        <View style={styles.search}>
          <TextInput
            placeholder="Search"
            value={searchQuery}
            onChangeText={onSearchChange}
            style={styles.searchbox}
            placeholderTextColor="#999"
          />
          <Ionicons name="search" size={20} color="#999" />
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => router.push("/Orders")}
        >
          <AntDesign name="shopping-cart" size={24} color="black" />
          {CartCount() > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{CartCount()}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#faf8f8ff",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },

  menuButton: {
    marginRight: 12,
    padding: 4,
  },

  search: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 10,
  },

  searchbox: {
    flex: 1,
    height: 40,
    color: "#000",
    fontSize: 15,
  },

  cartButton: {
    padding: 4,
    marginLeft: 12,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#ff4444",
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
});
