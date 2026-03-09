import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import MapScreen from './src/screens/MapScreen';
import ListScreen from './src/screens/ListScreen';
import BusDetailScreen from './src/screens/BusDetailScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack para navegação de mapa
function MapStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0066cc',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="MapList"
        component={MapScreen}
        options={{ title: 'Mapa em Tempo Real' }}
      />
      <Stack.Screen
        name="BusDetail"
        component={BusDetailScreen}
        options={{
          title: 'Detalhes do Ônibus',
          headerBackTitle: 'Voltar',
        }}
      />
    </Stack.Navigator>
  );
}

// Stack para navegação de lista
function ListStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0066cc',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="BusList"
        component={ListScreen}
        options={{ title: 'Ônibus Escolares' }}
      />
      <Stack.Screen
        name="BusDetail"
        component={BusDetailScreen}
        options={{
          title: 'Detalhes do Ônibus',
          headerBackTitle: 'Voltar',
        }}
      />
    </Stack.Navigator>
  );
}

// Navegação de abas principais
function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'MapTab') {
            iconName = focused ? 'map' : 'map-outline';
          } else if (route.name === 'ListTab') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'NotificationsTab') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBaractiveTintColor: '#0066cc',
        tabBarinactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: 5,
          paddingTop: 5,
        },
      })}
    >
      <Tab.Screen
        name="MapTab"
        component={MapStackNavigator}
        options={{
          title: 'Mapa',
          tabBarLabel: 'Mapa',
        }}
      />
      <Tab.Screen
        name="ListTab"
        component={ListStackNavigator}
        options={{
          title: 'Lista',
          tabBarLabel: 'Lista',
        }}
      />
      <Tab.Screen
        name="NotificationsTab"
        component={NotificationsScreen}
        options={{
          title: 'Notificações',
          tabBarLabel: 'Notificações',
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="BottomTabs" component={BottomTabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
