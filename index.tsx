
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar
} from 'react-native';

type MenuItem = {
  id: string;
  name: string;
  price: number;
};

const menuItems: MenuItem[] = [
  { id: '1', name: 'Chicken Burger', price: 350 },
  { id: '2', name: 'Cheese Pizza', price: 650 },
  { id: '3', name: 'Club Sandwich', price: 400 },
  { id: '4', name: 'French Fries', price: 200 },
  { id: '5', name: 'Chicken Zinger Roll', price: 300 },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.cafeName}>Campus Bites Cafe</Text>
        <Text style={styles.subtitle}>
          Fresh Food, Happy Mood!
        </Text>
      </View>

      <View style={styles.menuHeader}>
        <Text style={styles.menuTitle}>Our Menu</Text>
        <Text style={styles.count}>
          {menuItems.length} Items Available
        </Text>
      </View>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items found
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.itemName}>
                {item.name}
              </Text>
              <Text style={styles.itemId}>
                Item ID: {item.id}
              </Text>
            </View>

            <Text style={styles.price}>
              Rs. {item.price}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 18,
  },

  header: {
    backgroundColor: '#263B5E',
    padding: 25,
    marginTop: 45,
    borderRadius: 15,
    alignItems: 'center',
  },

  cafeName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 14,
    color: '#E0E7F1',
    marginTop: 6,
  },

  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 15,
  },

  menuTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#263B5E',
  },

  count: {
    fontSize: 13,
    color: '#555555',
  },

  list: {
    paddingBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E5EC',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  itemName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263B5E',
  },

  itemId: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#16845B',
  },

  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#777777',
    marginTop: 30,
  },
});

