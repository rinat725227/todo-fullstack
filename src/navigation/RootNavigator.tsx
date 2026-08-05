import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TasksScreen from '../screens/TasksScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import { useAuth } from '../context/AuthContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Кастомная иконка таба — простые фигуры на View (без библиотек, работает везде)
const TabIcon = ({ type, focused }: { type: 'tasks' | 'profile' | 'settings'; focused: boolean }) => {
  const color = focused ? '#007AFF' : '#999';
  const size = 24;

  if (type === 'tasks') {
    // Три горизонтальные линии = список
    return (
      <View className="items-center justify-center" style={{ width: size, height: size }}>
        <View style={{ width: 20, height: 3, backgroundColor: color, borderRadius: 2, marginBottom: 3 }} />
        <View style={{ width: 20, height: 3, backgroundColor: color, borderRadius: 2, marginBottom: 3 }} />
        <View style={{ width: 20, height: 3, backgroundColor: color, borderRadius: 2 }} />
      </View>
    );
  }

  if (type === 'profile') {
    // Круг + полукруг снизу = силуэт человека
    return (
      <View className="items-center justify-center" style={{ width: size, height: size }}>
        <View
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: color,
            marginBottom: 2,
          }}
        />
        <View
          style={{
            width: 18,
            height: 9,
            borderTopLeftRadius: 9,
            borderTopRightRadius: 9,
            backgroundColor: color,
          }}
        />
      </View>
    );
  }

  // settings: шестерёнка через большой круг с рамкой + маленький круг посередине
  return (
    <View className="items-center justify-center" style={{ width: size, height: size }}>
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 10,
          borderWidth: 3,
          borderColor: color,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: color }} />
      </View>
    </View>
  );
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.05,
          shadowRadius: 8,
          height: 66,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },
      }}
    >
      <Tab.Screen
        name="Tasks"
        component={TasksScreen}
        options={{
          title: 'Задачи',
          tabBarIcon: ({ focused }) => <TabIcon type="tasks" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Профиль',
          tabBarIcon: ({ focused }) => <TabIcon type="profile" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: 'Настройки',
          tabBarIcon: ({ focused }) => <TabIcon type="settings" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
