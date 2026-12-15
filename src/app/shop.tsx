import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function ShopScreen() {
  const router = useRouter();

  return (
    <View style={styles.screen}>

      <View style={styles.content}>
        <View style={styles.card}>
          <Text style={styles.shopName}>ร้านสวัสดิการ IT</Text>
          <Text style={styles.info}>
            เวลาเปิดร้าน: จันทร์ - ศุกร์ 08:30 - 16:30 น.
          </Text>
          <Text style={styles.info}>
            ผู้ดูแล: นายวีรยุทธ เปลี่ยนแก้ว (รหัสนักศึกษา 68319010012)
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, styles.productsButton]}
              onPress={() => router.push("/products")}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>ดูสินค้า</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.orderButton]}
              onPress={() => router.push("/order")}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>คิดเงิน</Text>
            </TouchableOpacity>
          </View>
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
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  shopName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 10,
    textAlign: "center",
  },
  info: {
    fontSize: 15,
    color: "#475569",
    marginBottom: 6,
    textAlign: "center",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
    marginTop: 18,
  },
  button: {
    flex: 1,
    minHeight: 44,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  productsButton: {
    backgroundColor: "#0284c7",
  },
  orderButton: {
    backgroundColor: "#16a34a",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
});