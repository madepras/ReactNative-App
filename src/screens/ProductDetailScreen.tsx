import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert, Image } from 'react-native';
import { useCart } from '../context/CartContext';

const ProductDetailScreen = ({ route }) => {
  const { product } = route.params;
  const { dispatch } = useCart();

  const addToCart = () => {
    dispatch({ type: 'ADD_ITEM', payload: { product } });
    Alert.alert('Sukses', 'Produk ditambahkan ke keranjang');
  };

  return (
    <View style={styles.container}>
      <Image source={product.image} style={styles.image} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>Rp {product.price.toLocaleString()}</Text>
      <Text style={styles.desc}>{product.desc}</Text>
      <Pressable style={styles.btn} onPress={addToCart}>
        <Text style={{ color: '#fff' }}>Tambah ke Keranjang</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    resizeMode: 'cover',
    backgroundColor: '#e0e0e0',
  },
  title: { marginTop: 12, fontSize: 22, fontWeight: '700' },
  price: { marginTop: 8, fontSize: 18, fontWeight: '600' },
  desc: { marginTop: 8, color: '#495057' },
  btn: {
    marginTop: 18,
    backgroundColor: '#6CA0DC',
    padding: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
});

export default ProductDetailScreen;
