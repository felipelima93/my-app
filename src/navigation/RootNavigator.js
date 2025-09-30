import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import CadastroScreen from '../screens/CadastroScreen';
import AdminScreen from '../screens/AdminScreen';
import FuncionarioScreen from '../screens/FuncionarioScreen';
import EstoqueScreen from '../screens/EstoqueScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Cadastro" component={CadastroScreen} />
      <Stack.Screen name="Admin" component={AdminScreen} />
      <Stack.Screen name="Funcionario" component={FuncionarioScreen} />
      <Stack.Screen name="Estoque" component={EstoqueScreen} />
    </Stack.Navigator>
  );
}
