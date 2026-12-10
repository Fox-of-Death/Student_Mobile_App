import { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native'

export default function greet() {
  const [name, setName] = useState("");
  return (
    <View style={styles.container}>
      <TextInput 
      style={styles.input}
      placeholder='พิมพ์ชื่อของคุณ'
      value={name}
      onChangeText={setName}
       />
      <Text style={styles.subtitle}>My First App</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563eb",
  },
  subtitle: {
    fontSize: 18,
    color: "#475569",
    marginTop: 8,
  },
  input:{
    fontSize: 18,
    color: "#475569"
  }
})