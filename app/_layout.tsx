import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Sản phẩm" }} />
      <Stack.Screen name="cart" options={{ title: "Giỏ hàng" }} />
      <Stack.Screen name="invoice" options={{ title: "Hoá đơn" }} />
    </Stack>
  );
}