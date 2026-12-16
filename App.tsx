import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FileBrowserScreen } from './src/screens/FileBrowserScreen';
import { Colors } from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: Colors.light.background },
        }}
      >
        <Stack.Screen name="FileBrowser" component={FileBrowserScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}