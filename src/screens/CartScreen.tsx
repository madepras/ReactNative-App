import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { useCart } from '../context/CartContext';
import { useTrans } from '../context/TransContext';

const CartScreen = () => {
  const { state, dispatch } = useCart();
  const { dispatch: transDispatch } = useTrans();   // <-- Tambahkan ini

  const items = state.items || [];

  const total = items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.qty,
    0
  );

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.productName}>{item.product.name}</Text>
        <Text>Rp {item.product.price.toLocaleString()}</Text>
      </View>

      <View style={{ alignItems: 'center' }}>
        <Text>Qty: {item.qty}</Text>

        <Pressable
          onPress={() =>
            dispatch({
              type: 'REMOVE_ITEM',
              payload: { productId: item.product.id },
            })
          }
        >
          <Text style={styles.deleteText}>Hapus</Text>
        </Pressable>
      </View>
    </View>
  );

  const handleCheckout = () => {
    if (items.length === 0) return;

    // Simpan transaksi
    transDispatch({
      type: 'ADD_TRANS',
      payload: {
        id: Date.now(),
        date: new Date().toLocaleString(),
        total: total,
        items: items,
      },
    });

    // Kosongkan keranjang
    dispatch({ type: 'CLEAR' });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.h1}>Keranjang</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={() => (
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            Keranjang kosong
          </Text>
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.totalText}>
          Total: Rp {total.toLocaleString()}
        </Text>

        <Pressable style={styles.checkout} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Checkout (demo)</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },

  h1: { fontSize: 22, fontWeight: '700', marginBottom: 18 },

  productName: { fontWeight: '700', fontSize: 16 },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },

  deleteText: { color: '#8AAED0', marginTop: 6 },

  footer: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderColor: '#ccc',
    marginTop: 20,
  },

  totalText: { fontWeight: '700', fontSize: 16 },

  checkout: {
    marginTop: 12,
    padding: 14,
    backgroundColor: '#6CA0DC',
    alignItems: 'center',
    borderRadius: 8,
  },

  checkoutText: { color: '#fff', fontWeight: '700' },
});

export default CartScreen;
