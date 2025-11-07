import React, { useState } from 'react';
import { Modal, View, TextInput, Button, Text } from 'react-native';

type Props = {
  visible: boolean;
  onClose: () => void;
  onAdd: (description: string) => void;
};

export default function AddTaskModal({ visible, onClose, onAdd }: Props) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={{ flex:1, justifyContent:'center', padding:20, backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View style={{ backgroundColor:'white', padding:16, borderRadius:8 }}>
          <Text style={{ fontWeight:'bold', marginBottom:8 }}>Nuevo task</Text>
          <TextInput
            placeholder="Descripción"
            value={text}
            onChangeText={setText}
            style={{ borderWidth:1, borderColor:'#ccc', padding:8, borderRadius:6, marginBottom:10 }}
          />
          <Button title="Agregar" onPress={handleAdd} />
          <View style={{height:8}} />
          <Button title="Cancelar" onPress={() => { setText(''); onClose(); }} />
        </View>
      </View>
    </Modal>
  );
}
