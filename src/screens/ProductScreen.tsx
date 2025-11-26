import React from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const ProductScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.h1}>Semua Motor</Text>
      </View>

      <View style={styles.listWrapper}>
        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
          />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#6CA0DC',
  },
  h1: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  listWrapper: {
    padding: 20,
  },
});

export default ProductScreen;
