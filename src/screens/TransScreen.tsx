import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useTrans } from '../context/TransContext';

const TransScreen = () => {
  const { state } = useTrans();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Riwayat Transaksi</Text>

      <FlatList
        data={state.transactions}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={() => (
          <Text style={{ textAlign: 'center', marginTop: 20 }}>
            Belum ada transaksi
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>{item.date}</Text>

            {item.items.map((i) => (
              <Text key={i.product.id}>
                {i.qty}x {i.product.name}
              </Text>
            ))}

            <Text style={styles.total}>
              Total: Rp {item.total.toLocaleString()}
            </Text>

          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 20 },
  card: {
    padding: 15,
    backgroundColor: '#f5f9ff',
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#6CA0DC',
  },
  date: { fontWeight: '700', marginBottom: 5 },
  total: { marginTop: 10, fontWeight: '700' },
  status: { color: '#6CA0DC', marginTop: 5 },
});

export default TransScreen;
