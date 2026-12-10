import { FlatList, StyleSheet, Text, View } from 'react-native'
type Students = { id: number; name: string; age: number; majer: string; }

const students: Students[] = [
  { id: 101, name: "Somchai", age: 18, majer: "Infromation Technology" },
  { id: 102, name: "Somsri", age: 19, majer: "Infromation Technology" },
  { id: 103, name: "Anan", age: 18, majer: "Accounting" },
]


export default function studentList() {
  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text> รหัส {item.id} . {item.majer}</Text>
        </View>
      )}
    />
  )
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, elevation: 2 },
  name: { fontSize: 18, fontWeight: "bold", color: "#2563eb" },
});