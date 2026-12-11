
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

interface MenuCardProps {
  name: string;
  price: number;
  image: any;
  onPress?: () => void;
}

const MenuCard: React.FC<MenuCardProps> = ({
  name,
  price,
  image,
  onPress,
}) => {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />

      <Text style={styles.name}>{name}</Text>

      <Text style={styles.price}>Rs. {price}</Text>

      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>Add to Order</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 10,
    borderRadius: 10,
    elevation: 3,
    alignItems: 'center',
  },

  image: {
    width: 120,
    height: 100,
    borderRadius: 8,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    color: 'green',
    marginTop: 5,
  },

  button: {
    backgroundColor: 'orange',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default MenuCard;
