import React,{useState} from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList, View, TextInput, TouchableOpacity } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { useDispatch, useSelector } from 'react-redux';
import { addNewTodo } from '../../store/actions/todoActions';
import TodoItem from '../../components/todo/todoItem';

type Props = RouteType<'todoExample'>;

const TodoExample: React.FC<Props> = ({ navigation, route }) => {
  const { todoList } = useSelector(state => state.todos);
  const [todo,setTodo]=useState("")
  const dispatch=useDispatch()
  const handleAddTodo=()=>{
    const form={
        id:Date.now(),
        todo:todo
    }
    dispatch(addNewTodo(form))
  }
  return (
    <SafeAreaView style={styles.container}>
        <View>
            <TextInput value={todo}
            onChangeText={(text)=>setTodo(text)}
            placeholder='enter todo'
            style={{
                padding:20,
                backgroundColor:"#ECECEC",
                borderWidth:0.5,
                margin:10,
                borderRadius:10,
                fontSize:18
            }}
            />
            <TouchableOpacity
            onPress={handleAddTodo}
            style={{
                padding:20,
                backgroundColor:"#5DD3B6",
                borderWidth:0.5,
                margin:10,
                borderRadius:10,
                justifyContent:"center",
                alignItems:"center"
            }}>
                <Text style={{ fontSize: 20, color: 'white' }}>Ekle</Text>
            </TouchableOpacity>
        </View>
      <FlatList
        data={todoList}
        renderItem={({ item }) => <TodoItem todo={item}/>}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default TodoExample;
