import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet
} from 'react-native';

const products = [
  { name: 'Almonds', price: 850 },
  { name: 'Cashews', price: 900 },
  { name: 'Pistachios', price: 1200 },
  { name: 'Dates', price: 350 },
  { name: 'Raisins', price: 400 },
  { name: 'Walnuts', price: 950 }
];

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        RANA DRY FRUITS
      </Text>

      <Text style={styles.subtitle}>
        Healthy Life, Happy Life!
      </Text>

      <Text style={styles.heading}>
        Our Products
      </Text>

      {products.map((item, index) => (
        <View style={styles.card} key={index}>
          <Text style={styles.name}>
            {item.name}
          </Text>
          <Text style={styles.price}>
            ₹{item.price} / kg
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8E7',
    padding: 20,
    paddingTop: 55
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#805000',
    textAlign: 'center'
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 8,
    color: '#777'
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 12
  },
  name: {
    fontSize: 19,
    fontWeight: 'bold'
  },
  price: {
    fontSize: 16,
    color: '#805000',
    marginTop: 8
  }
});
