import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router';

export default function index() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Example this days</Text>
      <Link href="/hello" style={styles.link}>1. Hello Native</Link>
      <Link href="/counter" style={styles.link}>2. Counter (useState)</Link>
      <Link href="/greet" style={styles.link}>3. Greet (TextInput)</Link>
      <Link href="/studentList" style={styles.link}>4. Student List (FlatList)</Link>
      <Link href="/studentAPI" style={styles.link}>5. Student จาก API</Link>
      <Link href="/profile" style={styles.link}>6. Profile</Link>
      <Link href="/cale" style={styles.link}>7. Calculator</Link>
      <Link href="/recipes" style={styles.link}>8. Recipes List (FlatList)</Link>
      <Link href="/shop" style={styles.link}>Shop IT</Link>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBlock: 4,
  },
  link: {
    backgroundColor: "#2563eb",
    color: "#fff",
    fontSize: 18,
    padding: 16,
    borderRadius: 12,
  }
})