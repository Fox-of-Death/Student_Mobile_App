import { Text, View, TextInput, StyleSheet } from 'react-native'
import React, { Component } from 'react'

export default class cale extends Component {
    state = {
        price: '',
        quantity: '',
    }
    calculateTotal(price: number, quantity: number) {
        return price * quantity
    }
    render() {
        const { price, quantity } = this.state
        const isValid = price !== '' && quantity !== ''
        const total = isValid
            ? this.calculateTotal(Number(price), Number(quantity))
            : 0
        const vat = total * 0.07
        return (
            <View style={styles.container}>
                <Text style={styles.title}>7. Calculater</Text>
                <Text style={styles.label}>ราคาสินค้า</Text>
                <TextInput
                    style={styles.input}
                    placeholder='กรอกราคาสินค้า'
                    keyboardType='numeric'
                    value={price}
                    onContentSizeChange={(text) => this.setState({ price: text })}
                />
                <Text style={styles.label}>จำนวนสินค้า</Text>
                <TextInput
                    style={styles.input}
                    placeholder='กรอกจำนวนสินค้า'
                    keyboardType='numeric'
                    value={quantity}
                    onChangeText={(text) => this.setState({ quantity: text })}
                />

                {isValid ? (
                    <View style={styles.result}>
                        <Text style={styles.result}>
                            ราคารวม: {total.toFixed(2)} บาท
                        </Text>
                        <Text style={styles.resultText}>
                            Vat 7%: {vat.toFixed(2)} บาท
                        </Text>
                        <Text style={styles.result}>
                            รวมทั้งหมด: {total + vat.toFixed(2)} บาท
                        </Text>
                    </View>
                ) : (
                    <Text style={styles.error}>
                        กรุณากรอกราคาและจำนวน
                    </Text>
                )}
            </View>
        )
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: '#fff'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
    },
    result: {
        marginTop: 10,
        padding: 15,
        backgroundColor: '#f2f2f2',
        borderRadius: 8
    },
    resultText: {
        fontSize: 16,
        marginBottom: 10
    },
    total: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '',
        marginTop: 5,
    },
    error: {
        color: 'red',
        fontSize: 16,
        marginTop: 10
    }

})