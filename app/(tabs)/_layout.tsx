import { Stack } from "expo-router";
import { CartProvider } from "../../context/CartContext";
import { OrderProvider } from "../../context/OrderContext";

export default function TabLayout() {
  return (
    <OrderProvider>
      <CartProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" />
          <Stack.Screen name="index" />
          <Stack.Screen name="NewArrivals" />
          <Stack.Screen name="Orders" />
        </Stack>
      </CartProvider>
    </OrderProvider>
  );
}
