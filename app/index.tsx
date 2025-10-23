import { useEffect, useState } from "react";
import { View, Text, Button, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { initDB, seedProducts } from "../src/db/db";
import { getAllProducts } from "../src/db/product.repo";
import { addToCart } from "../src/db/cart.repo";
import { Product } from "../src/models/types";

export default function ProductScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const router = useRouter() as any;

  useEffect(() => {
    (async () => {
      await initDB();
      await seedProducts();
      const list = await getAllProducts();
      setProducts(list);
    })();
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Xem giỏ hàng" onPress={() => router.push("/cart")} />
      <FlatList
        data={products}
        keyExtractor={(item) => item.product_id}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 8 }}>
            <Text>{item.name} - {item.price.toLocaleString()}₫ (Tồn: {item.stock})</Text>
            <Button title="Thêm vào giỏ" onPress={() => addToCart(item.product_id)} />
          </View>
        )}
      />
    </View>
  );
}
