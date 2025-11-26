import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useNavigation } from '@react-navigation/native';

const NavigationItemComponent = ({ title = '', icon = '', page = '' }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.navigationItemContainer}>
      <Pressable onPress={() => navigation.navigate(page)} style={{ flex: 1 }}>
        <View style={styles.navigationItemBody}>
          <Ionicons name={icon as any} size={28} color="#8AAED0" />
        </View>
        <View style={styles.navigationItemFooter}>
          <Text style={{ color: '#8AAED0', fontWeight: 'bold' }}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  navigationItemContainer: {
    width: 80,
    height: 80,
  },
  navigationItemBody: {
    flex: 1,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navigationItemFooter: {
    height: 20,
    alignItems: 'center',
    marginTop: 6,
  },
});

export default NavigationItemComponent;
