import React, { useState } from 'react';
import { View, Text, FlatList, Button, TouchableOpacity, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { addTask, removeTask } from '../store/tasksSlice';
import AddTaskModal from '../components/AddTaskModal';

export default function TasksScreen() {
  const tasks = useSelector((s: RootState) => s.tasks.items);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const handleAdd = (description: string) => {
    dispatch(addTask({ description }));
  };

  const handleRemove = (id: string) => {
    Alert.alert('Eliminar', '¿Eliminar este task?', [
      { text: 'Cancelar' }, { text: 'Eliminar', onPress: () => dispatch(removeTask({ id })) }
    ]);
  };

  return (
    <View style={{flex:1, padding:12}}>
      <Button title="Agregar nuevo task" onPress={() => setOpen(true)} />
      <FlatList
        data={tasks}
        keyExtractor={i => i.id}
        renderItem={({item}) => (
          <View style={{ padding:10, borderBottomWidth:1, borderColor:'#eee', flexDirection:'row', justifyContent:'space-between' }}>
            <Text>{item.description}</Text>
            <TouchableOpacity onPress={() => handleRemove(item.id)}>
              <Text style={{ color:'red' }}>Eliminar</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={{ marginTop:16 }}>No hay tasks</Text>}
      />
      <AddTaskModal visible={open} onClose={() => setOpen(false)} onAdd={handleAdd} />
    </View>
  );
}
