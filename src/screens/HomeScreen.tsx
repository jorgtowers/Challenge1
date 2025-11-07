import React from 'react';
import { View, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <View style={{ marginBottom:12, width:200 }}>
        <Button title="Tasks" onPress={() => navigation.navigate('Tasks')} />
      </View>
      <View style={{ width:200 }}>
        <Button title="Listado (remoto)" onPress={() => navigation.navigate('Listado')} />
      </View>
    </View>
  );
}
