import { useEffect, useState } from "react";
import { View, Text, Button, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { getCart, updateQty } from "../src/db/cart.repo";
import { CartItem } from "../src/models/types";


export default function CartScreen() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const router = useRouter() as any;


  async function loadCart() {
    const data = await getCart();
    setCart(data);
  }

  useEffect(() => {
    loadCart();
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 8 }}>
            <Text>{item.name} - {item.price.toLocaleString()}₫ x {item.qty}</Text>
            <View style={{ flexDirection: "row" }}>
              <Button title="-" onPress={async () => { await updateQty(item.id, item.qty - 1); loadCart(); }} />
              <Button title="+" onPress={async () => { await updateQty(item.id, item.qty + 1); loadCart(); }} />
            </View>
          </View>
        )}
      />
      <Button title="Xem hoá đơn" onPress={() => router.push("/invoice")} />
    </View>
  );
}
