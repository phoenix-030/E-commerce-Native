import { Entypo } from "@expo/vector-icons";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { useState } from "react";

import {
  Alert,
  Dimensions,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useCart } from "../../context/CartContext";

const { height } = Dimensions.get("window");

const Orders = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("");

  const handleBuyNow = () => {
    if (cart.length === 0) {
      Alert.alert("Cart Empty", "Please add items to cart first");
      return;
    }
    setShowPaymentModal(true);
  };

  const generateSecureUpiUrl = (
    upiId: string,
    amount: string,
    merchantName: string,
    transactionNote: string,
  ) => {
    const encodedMerchantName = encodeURIComponent(merchantName);
    const encodedNote = encodeURIComponent(transactionNote);
    return `upi://pay?pa=${upiId}&pn=${encodedMerchantName}&am=${amount}&cu=INR&tn=${encodedNote}`;
  };

  const handlePayment = async (paymentMethod: string) => {
    const totalAmount = getTotalPrice().replace("₹", "").replace(",", "");
    const upiId = "harishkumar28950-2@okaxis";
    const merchantName = "YourStore";
    const transactionNote = `Order_${Date.now()}`;

    if (!totalAmount || parseFloat(totalAmount) <= 0) {
      Alert.alert("Error", "Invalid amount");
      return;
    }

    const upiUrl = generateSecureUpiUrl(
      upiId,
      totalAmount,
      merchantName,
      transactionNote,
    );
    // PAYMENT

    try {
      switch (paymentMethod) {
        case "gpay":
          const gpayUrl = `tez://upi/pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
          await Linking.openURL(gpayUrl).catch(() => Linking.openURL(upiUrl));
          break;
        case "phonepe":
          const phonepeUrl = `phonepe://upi/pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
          await Linking.openURL(phonepeUrl).catch(() =>
            Linking.openURL(upiUrl),
          );
          break;
        case "paytm":
          const paytmUrl = `paytmmp://upi/pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&am=${totalAmount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
          await Linking.openURL(paytmUrl).catch(() => Linking.openURL(upiUrl));
          break;
        case "upi":
          await Linking.openURL(upiUrl);
          break;
        case "qr":
          Alert.alert(
            "QR Payment",
            "QR code will be generated. Please scan with any UPI app.",
          );
          break;
        case "cod":
          Alert.alert(
            "Cash on Delivery",
            "Your order will be delivered as soon as possible. Please keep the payment ready.",
          );
          break;
        default:
          Alert.alert("Payment", "Payment method selected: " + paymentMethod);
      }

      setShowPaymentModal(false);
      Alert.alert(
        "Order Successful",
        "Please complete the payment when delivery arrives.",
      );
    } catch (error) {
      console.error("Payment error:", error);
      Alert.alert(
        "Payment Error",
        "Could not open payment app. Please ensure you have the app installed.",
      );
    }
  };

  const PaymentOption = ({ icon, title, description, method, color }: any) => (
    <TouchableOpacity
      style={[
        styles.paymentOption,
        selectedPayment === method && styles.selectedPaymentOption,
      ]}
      onPress={() => setSelectedPayment(method)}
    >
      <View style={styles.paymentLeft}>
        <View style={[styles.paymentIcon, { backgroundColor: color }]}>
          <Text style={styles.paymentIconText}>{icon}</Text>
        </View>
        <View style={styles.paymentInfo}>
          <Text style={styles.paymentTitle}>{title}</Text>
          <Text style={styles.paymentDescription}>{description}</Text>
        </View>
      </View>
      <View style={styles.paymentRadio}>
        <View
          style={[
            styles.radioCircle,
            selectedPayment === method && styles.radioSelected,
          ]}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Cart</Text>
        <Text style={styles.subtitle}>View and manage your cart items</Text>
        <TouchableOpacity
          onPressOut={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back-circle-sharp" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {cart.length === 0 ? (
          <View style={styles.emptyState}>
            <Entypo name="shopping-bag" size={80} color="#ccc" />
            <Text style={styles.emptyText}>No items in cart</Text>
            <Text style={styles.emptySubtext}>Add items to see them here</Text>
          </View>
        ) : (
          // FIRSTBOX
          <View>
            <View style={styles.orderSummary}>
              <Text style={styles.summaryTitle}>Current Cart</Text>
              <Text style={styles.summaryPrice}>{getTotalPrice()}</Text>
              <Text style={styles.summaryCount}>
                {cart.length} items in cart
              </Text>
              <TouchableOpacity style={styles.buyButton} onPress={handleBuyNow}>
                <Text style={styles.buyButtonText}>Buy Now</Text>
              </TouchableOpacity>
            </View>

            {/* LISTTHE CARTITEM */}
            <Text style={styles.sectionTitle}>Cart Items</Text>
            {cart.map((item) => (
              <View key={item.id} style={styles.orderItem}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemCategory}>{item.category}</Text>
                  <Text style={styles.itemPrice}>{item.price}</Text>
                </View>
                <View style={styles.itemActions}>
                  <View style={styles.quantityControls}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Text style={styles.quantityButtonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.quantityText}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Text style={styles.quantityButtonText}>+</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeFromCart(item.id)}
                  >
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* modal */}
      <Modal
        visible={showPaymentModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowPaymentModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Payment Method</Text>
              <TouchableOpacity onPress={() => setShowPaymentModal(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.amountDisplay}>
              <Text style={styles.amountLabel}>Total Amount</Text>
              <Text style={styles.amountValue}>{getTotalPrice()}</Text>
            </View>

            <ScrollView style={styles.paymentOptions}>
              <PaymentOption
                icon="📱"
                title="PhonePe"
                description="Pay with PhonePe UPI"
                method="phonepe"
                color="#5c2d91"
              />
              <PaymentOption
                icon="🤑"
                title="gpay"
                description="Pay with Google Pay"
                method="gpay"
                color="#5c2d91"
              />
              <PaymentOption
                icon="💰"
                title="Paytm"
                description="Pay with Paytm Wallet/UPI"
                method="paytm"
                color="#004b8d"
              />
              <PaymentOption
                icon="🔗"
                title="Other UPI Apps"
                description="Pay with any UPI app"
                method="upi"
                color="#ff6b35"
              />
              <PaymentOption
                icon="📷"
                title="QR Code Payment"
                description="Scan QR to pay"
                // method="qr"
                color="#28a745"
              />
              <PaymentOption
                icon="💵"
                title="Cash on Delivery"
                description="Pay when you receive"
                method="cod"
                color="#6c757d"
              />
            </ScrollView>

            <TouchableOpacity
              style={[
                styles.payButton,
                !selectedPayment && styles.payButtonDisabled,
              ]}
              onPress={() => selectedPayment && handlePayment(selectedPayment)}
              disabled={!selectedPayment}
            >
              <Text style={styles.payButtonText}>Pay {getTotalPrice()}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#082eee",
    padding: 30,
    alignItems: "center",
    justifyContent: "flex-start",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    top: 50,
    left: 10,
    zIndex: 1,
    padding: 10,
    backgroundColor: "rgba(250, 144, 144, 0)",
    borderRadius: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 16,
    color: "#e3f2fd",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#666",
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    marginTop: 10,
  },
  orderSummary: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  summaryPrice: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#082eee",
    marginBottom: 5,
  },
  summaryCount: {
    fontSize: 14,
    color: "#666",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
  },
  orderItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2,
  },
  itemCategory: {
    fontSize: 12,
    color: "#666",
    marginBottom: 2,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#082eee",
  },
  itemActions: {
    alignItems: "flex-end",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  quantityButton: {
    backgroundColor: "#082eee",
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 4,
  },
  quantityButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  quantityText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#082eee",
    marginHorizontal: 8,
  },
  removeButton: {
    backgroundColor: "#dc3545",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  removeButtonText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  buyButton: {
    backgroundColor: "#28a745",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buyButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(107, 246, 7, 0.27)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: height * 0.8,
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  amountDisplay: {
    padding: 20,
    backgroundColor: "#f8f9fa",
    alignItems: "center",
  },
  amountLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  amountValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#082eee",
  },
  paymentOptions: {
    paddingHorizontal: 20,
    maxHeight: 300,
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },
  selectedPaymentOption: {
    borderColor: "#082eee",
    backgroundColor: "#f0f8ff",
  },
  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  paymentIconText: {
    fontSize: 20,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 2,
  },
  paymentDescription: {
    fontSize: 12,
    color: "#666",
  },
  paymentRadio: {
    padding: 10,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#ccc",
  },
  radioSelected: {
    borderColor: "#082eee",
    backgroundColor: "#082eee",
  },
  payButton: {
    backgroundColor: "#082eee",
    padding: 18,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 20,
    marginTop: 10,
  },
  payButtonDisabled: {
    backgroundColor: "#ccc",
  },
  payButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default Orders;
