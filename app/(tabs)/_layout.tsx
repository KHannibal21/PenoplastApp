import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: '#666',
        headerShown: true,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopColor: '#e5e5e5',
        },
        headerStyle: {
          backgroundColor: 'white',
        },
        headerTintColor: '#212121',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Негізгі',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{
              fontSize: focused ? 26 : 24,
              color,
              fontWeight: focused ? 'bold' : 'normal'
            }}>
              🎨
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: 'Бояу туралы',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{
              fontSize: focused ? 26 : 24,
              color,
              fontWeight: focused ? 'bold' : 'normal'
            }}>
              📖
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="types"
        options={{
          title: 'Материалдар',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{
              fontSize: focused ? 26 : 24,
              color,
              fontWeight: focused ? 'bold' : 'normal'
            }}>
              🧱
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="usage"
        options={{
          title: 'Қолданыс',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{
              fontSize: focused ? 26 : 24,
              color,
              fontWeight: focused ? 'bold' : 'normal'
            }}>
              🏛️
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="experiment"
        options={{
          title: 'Әдістер',
          tabBarIcon: ({ color, focused }) => (
            <Text style={{
              fontSize: focused ? 26 : 24,
              color,
              fontWeight: focused ? 'bold' : 'normal'
            }}>
              ⚗️
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}