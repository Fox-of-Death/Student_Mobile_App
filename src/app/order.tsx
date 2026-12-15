import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function OrderScreen() {
  const [priceText, setPriceText] = useState("");
  const [qty, setQty] = useState(1);

  const unitPrice = parseFloat(priceText);
  const validPrice = !Number.isNaN(unitPrice) && unitPrice > 0 ? unitPrice : 0;
  const total = validPrice * qty;

  const decreaseQty = () => {
    setQty((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQty = () => {
    setQty((prev) => prev + 1);
  };

  const resetOrder = () => {
    setPriceText("");
    setQty(1);
  };

  return (
    <View style={styles.screen}>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>ราคาต่อหน่วย</Text>
          <TextInput
            style={styles.input}
            placeholder="กรอกราคาสินค้า..."
            keyboardType="numeric"
            value={priceText}
            onChangeText={setPriceText}
          />

          <Text style={styles.label}>จำนวน</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={decreaseQty}
              activeOpacity={0.8}
            >
              <Text style={styles.qtyButtonText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qtyValue}>{qty}</Text>

            <TouchableOpacity
              style={styles.qtyButton}
              onPress={increaseQty}
              activeOpacity={0.8}
            >
              <Text style={styles.qtyButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.summaryBox}>
            <Text style={styles.summarySub}>
              ราคา {validPrice.toFixed(2)} x {qty} ชิ้น
            </Text>
            <Text style={styles.totalText}>ยอดเงินรวม: {total.toFixed(2)}</Text>
          </View>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={resetOrder}
            activeOpacity={0.8}
          >
            <Text style={styles.resetButtonText}>ล้างรายการ</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  headerBar: {
    minHeight: 56,
    backgroundColor: "#1e293b",
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    gap: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
  },
  input: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: "#0f172a",
    backgroundColor: "#f8fafc",
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  qtyButton: {
    minWidth: 48,
    minHeight: 44,
    borderRadius: 10,
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyButtonText: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "bold",
  },
  qtyValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0f172a",
    minWidth: 48,
    textAlign: "center",
  },
  summaryBox: {
    backgroundColor: "#f0fdf4",
    borderWidth: 1,
    borderColor: "#bbf7d0",
    borderRadius: 12,
    padding: 16,
    marginTop: 6,
    gap: 4,
  },
  summarySub: {
    fontSize: 14,
    color: "#15803d",
  },
  totalText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#166534",
  },
  resetButton: {
    minHeight: 44,
    borderRadius: 10,
    backgroundColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  resetButtonText: {
    color: "#334155",
    fontSize: 15,
    fontWeight: "600",
  },
});