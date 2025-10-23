import db from "./db";
import { CartItem } from "../models/types";

export async function getCart(): Promise<CartItem[]> {
  return await db.getAllAsync(`
    SELECT c.id, c.product_id, p.name, p.price, c.qty, p.stock
    FROM cart_items c
    JOIN products p ON c.product_id = p.product_id
  `);
}

export async function addToCart(productId: string) {
  const existing = await db.getFirstAsync(
    "SELECT qty FROM cart_items WHERE product_id = ?",
    [productId]
  );

  if (existing) {
    await db.runAsync("UPDATE cart_items SET qty = qty + 1 WHERE product_id = ?", [productId]);
  } else {
    await db.runAsync("INSERT INTO cart_items(product_id, qty) VALUES (?, 1)", [productId]);
  }
}

export async function updateQty(id: number, qty: number) {
  if (qty <= 0) {
    await db.runAsync("DELETE FROM cart_items WHERE id = ?", [id]);
  } else {
    await db.runAsync("UPDATE cart_items SET qty = ? WHERE id = ?", [qty, id]);
  }
}
