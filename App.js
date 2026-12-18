import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Principal from './src/screens/Principal'; 
import Secundario from './src/screens/Secundario';
import Terceario from './src/screens/Terceario';
import Evoluciones from './src/screens/Evoluciones';

const Stack = createStackNavigator();

export default function App() {
  return (
 
    <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Principal" component={Principal} />
      <Stack.Screen name="Secundario" component={Secundario} />
      <Stack.Screen name="Terceario" component={Terceario} />
      <Stack.Screen name="Evoluciones" component={Evoluciones} />
    </Stack.Navigator>
  </NavigationContainer>


  );
}

