import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function OrderScreen() {
  const [priceText, setPriceText] = useState("");
  const [qty, setQty] = useState(1);

  const trimmedPrice = priceText.trim();
  const parsedPrice = Number(trimmedPrice);
  const hasValidPrice =
    trimmedPrice !== "" && !Number.isNaN(parsedPrice) && Number.isFinite(parsedPrice);

  const subtotal = hasValidPrice ? parsedPrice * qty : 0;
  const discount = hasValidPrice && subtotal >= 200 ? subtotal * 0.1 : 0;
  const netTotal = subtotal - discount;

  const decreaseQty = () => {
    setQty((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQty = () => {
    setQty((prev) => prev + 1);
  };

  return (
    <View style={styles.screen}>
      {/* แถบหัวเรื่อง */}
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Order</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.label}>ราคาต่อชิ้น</Text>
          <TextInput
            style={styles.input}
            placeholder="กรอกราคาสินค้า..."
            keyboardType="decimal-pad"
            value={priceText}
            onChangeText={setPriceText}
          />

          <Text style={styles.label}>จำนวน</Text>
          <View style={styles.qtyRow}>
            <TouchableOpacity
              style={[styles.qtyButton, qty <= 1 && styles.qtyButtonDisabled]}
              onPress={decreaseQty}
              disabled={qty <= 1}
              activeOpacity={0.8}
            >
              <Text style={styles.qtyButtonText}>−</Text>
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

          {!hasValidPrice ? (
            <View style={styles.noticeBox}>
              <Text style={styles.noticeText}>กรุณากรอกราคาสินค้า</Text>
            </View>
          ) : (
            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>ยอดรวม</Text>
                <Text style={styles.summaryValue}>{subtotal.toFixed(2)} บาท</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>ส่วนลด (10% เมื่อครบ 200)</Text>
                <Text style={styles.discountValue}>
                  -{discount.toFixed(2)} บาท
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.netLabel}>ยอดสุทธิ</Text>
                <Text style={styles.netValue}>{netTotal.toFixed(2)} บาท</Text>
              </View>
            </View>
          )}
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
  qtyButtonDisabled: {
    backgroundColor: "#94a3b8",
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
  noticeBox: {
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    marginTop: 6,
  },
  noticeText: {
    color: "#dc2626",
    fontSize: 15,
    fontWeight: "600",
  },
  summaryBox: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 16,
    marginTop: 6,
    gap: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 14,
    color: "#475569",
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0f172a",
  },
  discountValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#ea580c",
  },
  divider: {
    height: 1,
    backgroundColor: "#cbd5e1",
  },
  netLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
  },
  netValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#16a34a",
  },
});