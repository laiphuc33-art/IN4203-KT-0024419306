import { useState } from 'react';

import { Pressable } from 'react-native';

import { StatusBar } from 'expo-status-bar';

import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';

import { createNativeStackNavigator }
  from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import BookingScreen from './screens/BookingScreen';

import { VisionContext } from './components/Vision';

import { Icon } from './components/Art';

import type { RootStackParamList } from './types';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

const MSSV = '0024419306';

export default function App() {

  const [enabled, setEnabled] = useState(false);

  return (
    <VisionContext.Provider
      value={{ enabled, setEnabled }}
    >

      <StatusBar style={enabled ? 'light' : 'dark'} />

      <NavigationContainer
        theme={enabled ? DarkTheme : DefaultTheme}
      >

        <Stack.Navigator
          screenOptions={{

            headerStyle: {
              backgroundColor: enabled
                ? '#000000'
                : '#F6F7F2',
            },

            headerTintColor: enabled
              ? '#FFFFFF'
              : '#123F38',

            headerShadowVisible: false,

            headerTitleAlign: 'center',

            headerTitleStyle: {
              fontSize: 16,
              fontWeight: '700',
            },

            headerBackButtonDisplayMode: 'minimal',

            headerRight: () => (

              <Pressable
                accessibilityRole="switch"

                accessibilityState={{
                  checked: enabled,
                }}

                accessibilityLabel="Hỗ trợ thị giác"

                accessibilityHint="Tăng cỡ chữ và độ tương phản"

                onPress={() =>
                  setEnabled((v) => !v)
                }

                style={{
                  width: 44,
                  height: 44,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >

                <Icon
                  name="eye"
                  color={enabled ? '#FFE55C' : '#106458'}
                  size={25}
                />

              </Pressable>
            ),
          }}
        >

          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: 'Homestay - ' + MSSV,
            }}
          />

          <Stack.Screen
            name="Detail"
            component={DetailScreen}
            options={{
              title: 'Chi tiết homestay',
            }}
          />

          <Stack.Screen
            name="Booking"
            component={BookingScreen}
            options={{
              title: 'Đặt phòng',
            }}
          />

        </Stack.Navigator>

      </NavigationContainer>

    </VisionContext.Provider>
  );
}