import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BrandComponent from '../components/BrandComponent';
import NavigationItemComponent from '../components/NavigationItemComponent';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView>
      <SafeAreaView style={styles.container}>
        
        <View style={styles.header}>
          <BrandComponent />
        </View>

        <View style={styles.navigation}>
          <NavigationItemComponent title="Home" icon="home-outline" page="HomeMain" />
          <NavigationItemComponent title="Cart" icon="cart-outline" page="Cart" />
          <NavigationItemComponent title="Product" icon="cube-outline" page="Product" />
          <NavigationItemComponent title="Trans" icon="documents-outline" page="Trans" />
        </View>

        <View style={styles.section}>
          <Text style={styles.h1}>Daftar Motor</Text>

          <View style={{ marginTop: 12 }}>
            {products.map(p => (
              <ProductCard
                key={p.id}
                product={p}   
                onPress={() => navigation.navigate('ProductDetail', { product: p })}
              />
            ))}
          </View>
        </View>

      </SafeAreaView>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    backgroundColor: '#6CA0DC',
    flex: 1,
  },
  header: {
    backgroundColor: '#6CA0DC',
    height: 150,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  navigation: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  section: {
    padding: 20,
  },
  h1: {
    fontSize: 20,
    fontWeight: '700',
  },
});

export default HomeScreen;
