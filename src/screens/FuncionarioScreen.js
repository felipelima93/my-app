import React from 'react';
import { View, Text, Button } from 'react-native';
import { logout } from '../services/auth';

export default function FuncionarioScreen({ navigation }) {
  return (
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <Text>Funcionário Dashboard</Text>
      <Button title="Estoque" onPress={() => navigation.navigate('Estoque')} />
      <Button title="Sair" onPress={async () => { await logout(); navigation.replace('Login'); }} />
    </View>
  );
}
