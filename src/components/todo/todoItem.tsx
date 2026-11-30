import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput } from 'react-native';
import { Edit2, TickCircle, Trash } from 'iconsax-react-nativejs';
import { useDispatch } from 'react-redux';
import { removeTodo, updateTodo } from '../../store/actions/todoActions';

const TodoItem: React.FC<Props> = ({ todo }) => {
  const dispatch = useDispatch();
  const [value, setValue] = useState(todo.todo);
  const [edit, setEdit] = useState(false);
  return (
    <View
      style={{
        backgroundColor: '#2e56e8ff',
        padding: 20,
        margin: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <View>
        <TextInput
          editable={edit}
          onChangeText={text => setValue(text)}
          style={{ fontSize: 20, color: edit?"black":'white',backgroundColor:edit?"#e2e2e2":'#2e56e8ff',padding:10,borderRadius:10,minWidth:250 }}
          value={value}
        />
        <Text style={{fontSize:20,color:"white"}}>state:{todo.todo}</Text>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <Pressable
          style={styles.button}
          onPress={() => dispatch(removeTodo(todo.id))}
        >
          <Trash size="32" color="#fff" variant="Bold" />
        </Pressable>
        {!edit ? (
          <Pressable onPress={() => setEdit(!edit)} style={styles.button}>
            <Edit2 size="32" color="#ffff" variant="Bold" />
          </Pressable>
        ) : (
          <Pressable onPress={() =>{ 
            setEdit(!edit);
        dispatch(updateTodo({
            id:todo.id,
            todo:value
        }))
        }} 
            style={styles.button}>
            <TickCircle size="32" color="#54e628ff" variant="Bold" />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  button: {
    marginHorizontal: 5,
  },
});

export default TodoItem;
