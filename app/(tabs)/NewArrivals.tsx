import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";

import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../../context/CartContext";

const newArrivals = [
  {
    id: 1,
    name: "Classic Leather Jacket",
    price: "₹4,999",
    category: "Outerwear",
    image: require("../../assets/images/Screenshot_20260421_093113.jpg"),
    badge: "NEW",
  },
  {
    id: 2,
    name: "Vintage Denim Jeans",
    price: "₹2,499",
    category: "Bottoms",
    image: require("../../assets/images/IMG_20260421_092950_899.jpg"),
    badge: "TRENDING",
  },
  {
    id: 3,
    name: "Silk Evening Dress",
    price: "₹3,799",
    category: "Dresses",
    image: require("../../assets/images/IMG_20260421_092952_298.jpg"),
    badge: "EXCLUSIVE",
  },
  {
    id: 4,
    name: "Designer Sneakers",
    price: "₹5,299",
    category: "Footwear",
    image: require("../../assets/images/IMG_20260421_092955_499.jpg"),
    badge: "LIMITED",
  },
  {
    id: 5,
    name: "Cashmere Sweater",
    price: "₹3,199",
    category: "Knitwear",
    image: require("../../assets/images/IMG_20260421_092953_827.jpg"),
    badge: "NEW",
  },
  {
    id: 6,
    name: "Designer Handbag",
    price: "₹7,899",
    category: "Accessories",
    image: require("../../assets/images/IMG_20260421_092957_081.jpg"),
    badge: "LUXURY",
  },
];

const featuredProducts = [
  {
    id: 7,
    name: "Summer Collection",
    price: "Starting ₹1,999",
    category: "Seasonal",
    image: require("../../assets/images/IMG_20260421_093001_591.jpg"),
    badge: "SUMMER",
  },
  {
    id: 8,
    name: "Athletic Wear",
    price: "Starting ₹1,499",
    category: "Sports",
    image: require("../../assets/images/IMG_20260421_092958_586.jpg"),
    badge: "SPORTS",
  },
  {
    id: 9,
    name: "Formal Collection",
    price: "Starting ₹2,999",
    category: "Business",
    image: require("../../assets/images/IMG_20260421_092949_303.jpg"),
    badge: "FORMAL",
  },
  {
    id: 10,
    name: "Casual Weekend",
    price: "Starting ₹999",
    category: "Casual",
    image: require("../../assets/images/IMG_20260421_092957_081.jpg"),
    badge: "CASUAL",
  },
];

const NewArrivals = () => {
  const { addToCart, CartCount } = useCart();

  const handleAddToCart = (item: any) => {
    console.log("Adding to cart:", item);
    addToCart(item);
    console.log("Item added to cart");
    console.log(`✅ ${item.name} added to cart!`);
  };

  const badgeStyles = {
    new: styles.new,
    trending: styles.trending,
    exclusive: styles.exclusive,
    limited: styles.limited,
    luxury: styles.luxury,
    summer: styles.summer,
    sports: styles.sports,
    formal: styles.formal,
    casual: styles.casual,
  };

  const getBadgeStyle = (badge: string) => {
    return (
      badgeStyles[badge.toLowerCase() as keyof typeof badgeStyles] || styles.new
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>New Arrivals</Text>
        <Text style={styles.subtitle}>Discover the latest fashion trends</Text>
        <TouchableOpacity
          onPressOut={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back-circle-sharp" size={24} color="black" />
        </TouchableOpacity>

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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.container1}>
          <Text style={styles.cardtitle}>Just In 🔥</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {newArrivals.map((item) => (
              <View style={styles.productCard} key={item.id}>
                <View style={styles.imageContainer}>
                  <Image source={item.image} style={styles.productImage} />
                  <View style={[styles.badge, getBadgeStyle(item.badge)]}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                </View>

                <View style={styles.productInfo}>
                  <Text style={styles.category}>{item.category}</Text>
                  <Text style={styles.productName} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.productPrice}>{item.price}</Text>

                  <TouchableOpacity
                    style={styles.addToCartButton}
                    onPress={() => handleAddToCart(item)}
                  >
                    <Text style={styles.buttonText}>Add to Cart</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.container1}>
          <Text style={styles.cardtitle}>Featured Collections ✨</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredProducts.map((item) => (
              <View style={styles.featuredCard} key={item.id}>
                <View style={styles.featuredImageContainer}>
                  <Image source={item.image} style={styles.featuredImage} />
                  <View style={styles.overlay}>
                    <Text style={styles.featuredBadge}>{item.badge}</Text>
                  </View>
                </View>
                <View style={styles.featuredInfo}>
                  <Text style={styles.featuredName}>{item.name}</Text>
                  <Text style={styles.featuredPrice}>{item.price}</Text>
                  <TouchableOpacity style={styles.exploreButton}>
                    <Text style={styles.exploreButtonText}>Explore</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.promocontainer}>
          <View style={styles.promoCard}>
            <Text style={styles.promoTitle}>Special Offer!</Text>
            <Text style={styles.promoSubtitle}>
              Get 20% off on all new arrivals
            </Text>
            <Text style={styles.promoCode}>Use code: NEW20</Text>
            <TouchableOpacity style={styles.shopNowButton}>
              <Text style={styles.shopNowText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#ebeaeaff",
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000ff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#000000ff",
    textAlign: "center",
    marginTop: 5,
  },
  scrollContent: {
    paddingBottom: 20,
  },

  container1: {
    marginTop: 20,
    marginBottom: 20,
    padding: 15,
  },
  cardtitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#41566bff",
    marginHorizontal: 20,
    marginBottom: 15,
    letterSpacing: 0.5,
  },

  productCard: {
    width: 180,
    backgroundColor: "#f6f6f6ff",
    borderRadius: 12,
    marginRight: 15,
    marginLeft: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: "relative",
  },
  productImage: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    resizeMode: "cover",
  },



  // Bdege edts
  badge: {
    position: "absolute",
    top: 10,
    right: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  new: {
    backgroundColor: "#28a745",
  },
  trending: {
    backgroundColor: "#fd7e14",
  },
  exclusive: {
    backgroundColor: "#6f42c1",
  },
  limited: {
    backgroundColor: "#dc3545",
  },
  luxury: {
    backgroundColor: "#ffc107",
  },
  summer: {
    backgroundColor: "#17a2b8",
  },
  sports: {
    backgroundColor: "#20c997",
  },
  formal: {
    backgroundColor: "#343a40",
  },
  casual: {
    backgroundColor: "#6c757d",
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  productInfo: {
    padding: 12,
  },
  category: {
    fontSize: 12,
    color: "#6c757d",
    marginBottom: 4,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 8,
    height: 35,
  },
  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#e74c3c",
    marginBottom: 10,
  },
  addToCartButton: {
    backgroundColor: "#2c3e50f3",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#5ff508ff",
    fontSize: 12,
    fontWeight: "600",
  },

  // -----------------
  featuredCard: {
    width: 180,
    backgroundColor: "#f6f6f6ff",
    borderRadius: 12,
    marginRight: 15,
    marginLeft: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuredImageContainer: {
    position: "relative",
  },
  featuredImage: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    resizeMode: "cover",
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingVertical: 8,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  featuredBadge: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
  },
  featuredInfo: {
    padding: 12,
  },
  featuredName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 4,
  },
  featuredPrice: {
    fontSize: 14,
    color: "#6c757d",
    marginBottom: 10,
  },
  exploreButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#2c3e50",
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: "center",
  },
  exploreButtonText: {
    color: "#2c3e50",
    fontSize: 12,
    fontWeight: "600",
  },
  promocontainer: {
    marginHorizontal: 20,
    marginTop: 20,
  },
  promoCard: {
    backgroundColor: "linear-gradient(135deg, #000000 0%, #000000 100%)",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#070707",
    marginBottom: 5,
  },
  promoSubtitle: {
    fontSize: 14,
    color: "#080808",
    marginBottom: 10,
    textAlign: "center",
  },
  promoCode: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    backgroundColor: "rgb(10, 10, 10)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 15,
  },
  shopNowButton: {
    backgroundColor: "#fff",
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 20,
  },
  shopNowText: {
    color: "#667eea",
    fontSize: 14,
    fontWeight: "bold",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 10,
    zIndex: 1,
    padding: 10,

    backgroundColor: "rgba(251, 248, 248, 0)",
    borderRadius: 50,
  },
  cartButton: {
    position: "absolute",
    top: 50,
    right: 10,
    zIndex: 1,
    padding: 10,
    backgroundColor: "rgba(251, 248, 248, 0)",
    borderRadius: 50,
  },
  cartBadge: {
    position: "absolute",
    top: 5,
    right: 5,
    backgroundColor: "red",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
});

export default NewArrivals;
