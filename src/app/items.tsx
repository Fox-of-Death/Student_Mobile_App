import { SHOP_API_URL } from "@/config";
import { item } from "@/types";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function ShopAPI() {
  const [items, setItems] = useState<item[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadItems = async (q: string) => {
    try {
      setError("");
      const trimmed = q.trim();
      const url = trimmed
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(trimmed)}`
        : SHOP_API_URL;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const raw = await res.json();
      const list: item[] = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.products)
          ? raw.products
          : [];
      setItems(list);
    } catch (e) {
      setError(
        "Cannot connect to API. Check: API running, correct IP (not localhost), same Wi-Fi, Firewall allowed."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadItems(search);
  }, [search]);

  const onRefresh = () => {
    setRefreshing(true);
    loadItems(search);
  };

  if (loading) {
    return <ActivityIndicator size="large" style={styles.loader} />;
  }

  if (error && items.length === 0) {
    return <Text style={styles.error}>{error}</Text>;
  }

  return (
    <FlatList
      style={styles.container}
      data={items}
      keyExtractor={(entry, index) =>
        entry.id !== undefined ? entry.id.toString() : index.toString()
      }
      contentContainerStyle={styles.list}
      refreshing={refreshing}
      onRefresh={onRefresh}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={styles.header}>
          <TextInput
            style={styles.search}
            placeholder="ค้นหาชื่อสินค้า..."
            value={search}
            onChangeText={setSearch}
          />
          {error ? (
            <Text style={styles.error}>{error}</Text>
          ) : (
            <Text style={styles.count}>พบ {items.length} รายการ</Text>
          )}
        </View>
      }
      ListEmptyComponent={
        error ? undefined : <Text style={styles.empty}>ไม่พบสินค้า</Text>
      }
      renderItem={({ item: product }) => {
        const title = product.title ?? product.name ?? "ไม่มีชื่อสินค้า";
        return (
          <View style={styles.card}>
            {Boolean(product.thumbnail) && (
              <Image
                source={{ uri: product.thumbnail }}
                style={styles.image}
                resizeMode="cover"
              />
            )}
            <Text style={styles.name}>{title}</Text>
            {product.category !== undefined && (
              <Text style={styles.meta}>หมวดหมู่: {product.category}</Text>
            )}
            {product.rating !== undefined && (
              <Text style={styles.meta}>คะแนน: {product.rating}</Text>
            )}
            {product.price !== undefined && (
              <Text style={styles.price}>ราคา: ${product.price}</Text>
            )}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  list: {
    padding: 16,
    gap: 12,
  },
  header: {
    gap: 10,
    marginBottom: 4,
  },
  search: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  count: {
    color: "#475569",
    fontSize: 14,
  },
  error: {
    margin: 24,
    color: "#dc2626",
    fontSize: 16,
  },
  empty: {
    textAlign: "center",
    color: "#94a3b8",
    marginTop: 24,
    fontSize: 15,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  image: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 6,
    backgroundColor: "#e2e8f0",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
  },
  meta: {
    fontSize: 14,
    color: "#475569",
  },
  price: {
    fontSize: 15,
    fontWeight: "600",
    color: "#16a34a",
    marginTop: 2,
  },
});