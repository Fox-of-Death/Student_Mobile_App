import { STUDENT_API_URL } from "@/config";
import { Student } from "@/types";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function studentAPI() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadStudents = async (q: string) => {
    // TODO 1
    try {
      setError("");
      const url = q.trim()
        ? STUDENT_API_URL + "?search=" + encodeURIComponent(q.trim())
        : STUDENT_API_URL;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setStudents(data);
    } catch (e) {
      setError(
        "Cannot connect to API. Check: API running, correct IP (not localhost), same Wi-Fi, Firewall allowed.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };
  // โหลดตอนเปิดหน้า และโหลดใหม่ทุกครั้งที่พิมพ์ค้นหา
  useEffect(() => {
    loadStudents(search);
  }, [search]);

  // ท 3 : ดึงหน้าจอลงเพื่อโหลดใหม่
  const onRefresh = () => {
    setRefreshing(true);
    loadStudents(search);
  };

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <FlatList
      style={styles.container}
      data={students}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      refreshing={refreshing}
      onRefresh={onRefresh}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={{ gap: 12 }}>
          <TextInput
            style={styles.search}
            placeholder="ค้นหาจากชื่อ..."
            value={search}
            onChangeText={setSearch}
          />
          {error ? (
            <Text style={styles.error}>{error}</Text>
          ) : (
            <Text style={styles.count}>พบ {students.length} คน</Text>
          )}
        </View>
      }
      ListEmptyComponent={
        error ? undefined : <Text style={styles.empty}>ไม่พบนักศึกษา</Text>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>รหัส: {item.id}</Text>
          <Text>อายุ: {item.age}</Text>
          <Text>สาขา: {item.major}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f1f5f9" },
  list: { padding: 16, gap: 12 },
  search: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    marginTop: 16,
  },
  count: { marginHorizontal: 16, marginTop: 12, color: "#475569" },
  error: { margin: 24, color: "#dc2626", fontSize: 16 },
  empty: { textAlign: "center", color: "#94a3b8", marginTop: 24 },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 14 },
  name: { fontSize: 18, fontWeight: "bold" },
});
