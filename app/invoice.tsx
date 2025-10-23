import { useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
import { getCart } from "../src/db/cart.repo";
import { CartItem } from "../src/models/types";

export default function InvoiceScreen() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getCart();
      setCart(data);
    })();
  }, []);

  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0);
  const vat = total * 0.1;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>Hóa đơn</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text>{item.name} - {item.qty} x {item.price.toLocaleString()}₫</Text>
        )}
      />
      <Text style={{ marginTop: 10 }}>Tạm tính: {total.toLocaleString()}₫</Text>
      <Text>VAT (10%): {vat.toLocaleString()}₫</Text>
      <Text style={{ fontWeight: "bold" }}>Tổng cộng: {(total + vat).toLocaleString()}₫</Text>
    </View>
  );
}
