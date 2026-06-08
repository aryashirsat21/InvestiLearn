import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import CaseIntroScreen from './src/screens/CaseIntroScreen';
import InvestigationScreen from './src/screens/InvestigationScreen';
import CaseSolvedScreen from './src/screens/CaseSolvedScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
          initialRouteName="Home"
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="CaseIntro" component={CaseIntroScreen} />
          <Stack.Screen name="Investigation" component={InvestigationScreen} />
          <Stack.Screen name="CaseSolved" component={CaseSolvedScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
