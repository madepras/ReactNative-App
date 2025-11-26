import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './screens/HomeScreen';
import CartScreen from './screens/CartScreen';
import ProductScreen from './screens/ProductScreen';
import TransScreen from './screens/TransScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons';
import { CartProvider } from './context/CartContext';
import { TransProvider } from './context/TransContext';
import ProductDetailScreen from './screens/ProductDetailScreen';

const Stack = createNativeStackNavigator();
const Root = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// =========================
// HOME STACK (Tanpa Trans)
// =========================
const HomeStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Product" component={ProductScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
};

// =========================
// TAB NAVIGATION
// =========================
const MainTab = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: () => (
            <Ionicons name="home-outline" size={24} color={'#6CA0DC'} />
          ),
        }}
      />
      <Tab.Screen
        name="Trans"
        component={TransScreen}
        options={{
          tabBarIcon: () => (
            <Ionicons name="documents-outline" size={24} color={'#6CA0DC'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// =========================
// ROOT NAVIGATION
// =========================
export default function App() {
  return (
    <TransProvider>    
      <CartProvider>
        <NavigationContainer>
          <Root.Navigator initialRouteName="MainTab">
            <Root.Screen
              name="MainTab"
              component={MainTab}
              options={{ headerShown: false }}
            />
          </Root.Navigator>
        </NavigationContainer>
      </CartProvider>
    </TransProvider>
  );
}
