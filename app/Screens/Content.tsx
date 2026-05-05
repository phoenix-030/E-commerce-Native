import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../../context/CartContext";
import { getProducts, Product } from "../api/productsApi";

const Content = ({ searchQuery }: { searchQuery: string }) => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = async () => {
    setError("");

    try {
      const data = await getProducts();
      if (data.length === 0) {
        setError("No products available at the moment.");
      }
      setProducts(data);
    } catch (fetchError) {
      console.log("Fetch products error:", fetchError);
      setError("Unable to load products. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return products;
    return products.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query),
    );
  }, [products, searchQuery]);

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.title,
      price: `₹${product.price}`,
      category: product.category,
      image: { uri: product.thumbnail },
      badge: product.category.toUpperCase(),
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#082eee" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Productss</Text>

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : filteredProducts.length === 0 ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            No products found for {searchQuery}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredProducts}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.thumbnail }} style={styles.image} />
              </View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.category}>{item.category}</Text>
              <Text style={styles.price}>₹{item.price}</Text>

              <TouchableOpacity
                style={styles.cart}
                onPress={() => handleAddToCart(item)}
              >
                <Text style={styles.cartText}>Add to Cart</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
};

export default Content;





 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  heading: {
    fontFamily: "monospace",
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#111",
  },
  errorContainer: {
    padding: 24,
    alignItems: "center",
  },
  errorText: {
    color: "#d9534f",
    fontSize: 16,
    textAlign: "center",
  },
  searchInput: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fafafa",
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: "#111",
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },

  columnWrapper: {
    gap: 12,
    justifyContent: "space-between",
    marginBottom: 20,
  },
  card: {
    flex: 1,
    minWidth: 0,
    marginBottom: 0,
    borderRadius: 16,
    backgroundColor: "#f5f4f4ff",
    padding: 12,
    elevation: 4,
  },
  imageContainer: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f0f0f0",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 12,
    textAlign: "center",
    color: "#0d0d0d",
  },
  category: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    color: "#e00",
    textAlign: "center",
    marginTop: 8,
  },
  cart: {
    height: 40,
    marginTop: 12,
    gap: 8,

    backgroundColor: "#082eee",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  cartText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
