import { useState } from 'react'
import { StyleSheet, Text, View, Pressable } from 'react-native'
import { useState } from 'react'
import { StyleSheet, Text, View, Pressable } from 'react-native'

export default function counter() {
    const [count, setCount] = useState(0);
    return (
        <View style={styles.container}>
            <Text style={styles.number}>{count}</Text>
            <View style={styles.row}>
                <Pressable style={styles.button} onPress={() => setCount(count - 1)}>
                    <Text style={styles.buttonText}>- ลด</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => setCount(count + 1)}>
                    <Text style={styles.buttonText}>+ เพิ่ม</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  number: {
    fontSize: 72,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10
  },
  buttonText: {
    color: "#fff",
    fontSize: 18
  },
});
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  number: {
    fontSize: 72,
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginTop: 16
  },
  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10
  },
  buttonText: {
    color: "#fff",
    fontSize: 18
  },
});