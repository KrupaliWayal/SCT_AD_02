import { useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { IconButton } from "react-native-paper";
import Fallback from "../components/Fallback";

const TodoScreen = () => {
    //init states
    const [todo, setTodo] = useState("")
    const [todoList, setTodoList] = useState("")
    const [editedTodo, setEditedTodo] = useState(null)

    //handle add todo
    const handleAddToDo = () => {

      if(todo === ""){
        return;
      }

      setTodoList([...todoList, {id : Date.now().toString(), title: todo}])
      setTodo("")
    }

    //handle delete todo
    const handleDeleteToDo = (id) => {
      const updatedToDoList = todoList.filter((todo) => todo.id !== id)
      setTodoList(updatedToDoList)
    }

    //handle edit
    const handleEditToDo = (todo) => {
      setEditedTodo(todo)
      setTodo(todo.title)
    }

    //handle update
    const handleUpdateToDo = () => {

      const updatedTodos = todoList.map((item) => {
        if(item.id === editedTodo.id){
          return {...item, title: todo}
        }
        return item;
      });
      setTodoList(updatedTodos);
      setEditedTodo(null);
      setTodo("");
    };

    //render todos
    const renderTodolist= ({item, index}) => {
        return (
            <View style={{
              backgroundColor: "#1e90ff",
              borderRadius: 6, 
              paddingHorizontal: 6,
              paddingVertical:8, 
              marginBottom: 12,
              flexDirection: "row",
              alignItems: "center",
              shadowColor: "#000",
              shadowOffset:{width: 0,height: 2},
              shadowOpacity: 0.8,
              shadowRadius: 3,
              elevation: 3
            }}>              
                <Text style={{
                  color: "#ffffff", 
                  fontSize: 20, 
                  fontWeight: 800,
                  flex: 1
                  }}>
                  {item.title}
                </Text>
                <IconButton icon="pencil" iconColor="#ffffff" onPress={() => handleEditToDo(item)}/>
                <IconButton icon="trash-can" iconColor="#ffffff" onPress={() => handleDeleteToDo(item.id)}/>
            </View>
        );
    };

  return (
    <View style={{marginHorizontal: 16}}>
      <TextInput
        style={{
            borderWidth: 2 , 
            borderColor: "#1e90ff", 
            borderRadius: 6,
            paddingVertical: 8,
            marginTop:60,
            paddingHorizontal:16,
        }}
        placeholder="Add a task"
        value={todo}
        onChangeText={(userText) => setTodo(userText)}
      />
      
      {
        editedTodo ? <TouchableOpacity 
      style={{
        backgroundColor: "#000000",
        borderRadius:6 ,
        paddingVertical:8,
        marginVertical: 34,
        alignItems: "center",
        }}
        onPress={() => handleUpdateToDo()}
    >
        <Text style={{color:"#ffff", fontWeight: "bold", fontSize: 20}}>
            Save
        </Text>
      </TouchableOpacity> : <TouchableOpacity 
      style={{
        backgroundColor: "#000000",
        borderRadius:6 ,
        paddingVertical:8,
        marginVertical: 34,
        alignItems: "center",
        }}
        onPress={() => handleAddToDo()}
    >
        <Text style={{color:"#ffff", fontWeight: "bold", fontSize: 20}}>
            Add
        </Text>
      </TouchableOpacity>
      }

      <FlatList data={todoList} renderItem={renderTodolist}/>

      {
        todoList.length <=0 && <Fallback/>
      }

    </View>
  )
}

export default TodoScreen

const styles = StyleSheet.create({})
