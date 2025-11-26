import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';

type Product = {
  id: number;
  name: string;
  price: number;
  image: any;
  desc?: string;
};

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

const ProductCard = ({ product, onPress }: ProductCardProps) => {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={product.image} style={styles.image} />
      <View style={styles.body}>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>Rp {product.price.toLocaleString()}</Text>
        <Text numberOfLines={2} style={styles.desc}>
          {product.desc}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  image: {
    width: 80,
    height: 60,
    borderRadius: 6,
    resizeMode: 'cover',
    backgroundColor: '#DDD',
  },
  body: {
    marginLeft: 12,
    flex: 1,
  },
  title: { fontSize: 16, fontWeight: '700' },
  price: { marginTop: 6, fontWeight: '600', color: '#6CA0DC' },
  desc: { marginTop: 4, color: '#495057' },
});

export default ProductCard;
