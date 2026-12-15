import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ShopAPI() {
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
  };

  if (error && items.length === 0) {
    return <Text style={styles.error}>{error}</Text>;
  }

  return (
    <FlatList
      style={styles.container}
      renderItem={() => {
        return (
          <View style={styles.card}>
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