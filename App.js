import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TouchableWithoutFeedback, TextInput, KeyboardAvoidingView, Platform, Keyboard } from 'react-native';
import { theme } from './color';
import { useEffect, useState } from 'react';

export default function App() {

  /* 변수 */
  const [working, setWorking] = useState(true);
  const [text, setText] = useState("");
  const [toDos, setToDos] = useState([]);
  const [travels, setTravels] = useState([]);

  /* 함수 */
  const work = () => {
    setWorking(true);
    setText("");
  }
  const travel = () => {
    setWorking(false);
    setText("");
  }
  const onChangeText = (payload) => setText(payload);
  const addTodo = () => {
    if(text === "") {
      alert("입력된 값이 없습니다.");
      return; 
    }

    const trimmedText = text.trim();

    const newTodo = {
      id: Date.now(),
      text: trimmedText
    }

    setToDos((prev) => {
      return [...prev, newTodo];
    })
    alert("할일이 등록되었습니다.");
    setText("");
  }

  const addTravel = () => {
     if(text === "") {
      alert("입력된 값이 없습니다.");
      return; 
    }

    const trimmedText = text.trim();

    const newTravel = {
      id: Date.now(),
      text: trimmedText
    }

    setTravels((prev) => {
      return [...prev, newTravel];
    })
    alert("여행지가 등록되었습니다.");
    setText("");
  }

  useEffect(()=> {
    setWorking()
  }, [])

  return (
    <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar style="light" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity onPress={work}>
              <Text style={{...styles.btnText, color : working ? "white" : theme.grey}} >Work</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={travel}>
              <Text style={{...styles.btnText, color : working ? theme.grey : "white"}} >Travel</Text>
            </TouchableOpacity>
          </View>
          <View>
            <TextInput 
              onChangeText={onChangeText}
              style={styles.input}
              value={text}
              placeholder={working ? 'Add a ToDo' : 'Where do you want to go?'}
              keyboardType='default'
              placeholderTextColor="red"
              returnKeyType='done'
              onSubmitEditing={working ? addTodo : addTravel}
            >
            </TextInput>
          </View>
          <View style={styles.todoContainer}>
            {(working ? toDos : travels).length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>등록된 {working ? '해야 할 일이' : '여행지가'} 없습니다.</Text>
              </View>
            ) : (
              (working ? toDos : travels).map((item) => {
              return (
                <View style={styles.todoContainer} key={item.id}>
                    <Text style={styles.toDoText}>{item.text}</Text>
                </View>
              )
              })
            )}
          </View>
      </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.bg,
    paddingHorizontal: 20
  },
  header: {
    marginTop: 100,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  btnText: {
    fontSize: 38,
    fontWeight: "600",
    color: "white"
  },
  input: {
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginTop: 20,
    fontSize: 18
  },
 todoContainer: {
    flex: 1, 
  },
  emptyContainer: {
    flex: 1, 
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "white",
    fontSize: 18,
    fontWeight: "500",
  },
  toDo: {
    backgroundColor: theme.grey, 
    marginBottom: 10,           
    paddingVertical: 18,        
    paddingHorizontal: 25,      
    borderRadius: 15,           
    flexDirection: "row",       
    alignItems: "center",
    justifyContent: "space-between",
  },
  toDoText: {
    color: "white",             
    fontSize: 16,
    fontWeight: "500",
  },
});
