
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
} from 'react-native';

import MenuCard from './MenuCard';

export default function App() {
  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);

  const addOrder = (price: number) => {
    setOrderCount(orderCount + 1);
    setTotal(total + price);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Food Menu</Text>

      <MenuCard
        name="Chicken Pizza"
        price={1200}
        image={require('./assets/pizza.png')}
        onPress={() => addOrder(1200)}
      />

      <MenuCard
        name="Burger"
        price={500}
        image={require('./assets/burger.png')}
        onPress={() => addOrder(500)}
      />

      <Text style={styles.order}>
        Total Orders: {orderCount}
      </Text>

      <Text style={styles.total}>
        Total Amount: Rs. {total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  order: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
  },
  total: {
    fontSize: 20,
    color: 'green',
    fontWeight: 'bold',
    marginTop: 10,
  },
});
