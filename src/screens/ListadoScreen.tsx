import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Image } from 'react-native';

type Item = {
  id: string;
  name: string;
  avatar?: string;
};

export default function ListadoScreen() {
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch('https://6172cfe5110a740017222e2b.mockapi.io/elements')
      .then(res => res.json())
      .then((json: Item[]) => { if (mounted) setData(json); })
      .catch(err => { if (mounted) setError(err.message || 'Error'); })
      .finally(() => { if (mounted) setLoading(false); });

    return () => { mounted = false; };
  }, []);

  if (loading) return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
      <ActivityIndicator size="large" />
      <Text>Cargando...</Text>
    </View>
  );

  if (error) return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
      <Text>Error: {error}</Text>
    </View>
  );

  return (
    <FlatList
      data={data}
      keyExtractor={i => i.id}
      renderItem={({item}) => (
        <View style={{ padding:12, borderBottomWidth:1, borderColor:'#eee', flexDirection:'row', alignItems:'center', justifyContent:'space-between' }}>
          <View style={{ flex:1 }}>
            <Text style={{ fontWeight:'600' }}>{item.name}</Text>
          </View>
          {item.avatar ? (
            <Image source={{ uri: item.avatar }} style={{ width:48, height:48, borderRadius:24, marginLeft:12 }} />
          ) : null}
        </View>
      )}
      ListEmptyComponent={<Text style={{ padding:16 }}>No se encontraron elementos</Text>}
    />
  );
}
