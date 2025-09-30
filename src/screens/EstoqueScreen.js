import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { listProducts, addSampleProduct } from '../services/db';

export default function EstoqueScreen() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const load = async () => {
      await addSampleProduct(); // add one sample if empty
      const p = await listProducts();
      setProducts(p);
    };
    load();
  }, []);

  return (
    <View style={{flex:1,padding:16}}>
      <Text style={{fontSize:18,marginBottom:8}}>Estoque (local SQLite)</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => <Text>{item.name} — {item.quantity}</Text>}
        ListEmptyComponent={<Text>Nenhum produto</Text>}
      />
    </View>
  );
}
