import React from 'react';
import { StyleSheet, View, Image, Text } from 'react-native';

const BrandComponent = () => {
  return (
    <View style={styles.brandContainer}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.title}>BeliMotor</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingLeft: 10,
  },

  logo: {
    width: 80,
    height: 80,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#E8F1FF',
    textShadowColor: '#8fc9ff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 5,
  },
});

export default BrandComponent;
