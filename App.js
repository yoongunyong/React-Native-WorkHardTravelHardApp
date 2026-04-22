import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TouchableWithoutFeedback, TextInput, KeyboardAvoidingView, Platform, Keyboard, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from './color';
import { useEffect, useState } from 'react';

export default function App() {

  /* 변수 */
  const [working, setWorking] = useState(true);
  const [inputText, setInputText] = useState("");
  const [toDos, setToDos] = useState({});
  const [travels, setTravels] = useState({});

  /* 함수 */
  const work = () => {
    setWorking(true);
    setInputText("");
  }
  const travel = () => {
    setWorking(false);
    setInputText("");
  }
  const onChangeText = (payload) => setInputText(payload);

  const addTodo = async() => {
    if(inputText === "") {
      alert("입력된 값이 없습니다.");
      return; 
    }

    const trimmedText = inputText.trim();

    const newTodo = {[Date.now()] : {text: trimmedText, work: working}};
    const todoList = Object.assign({}, toDos, newTodo);

    await saveTodos(todoList);
    setToDos(todoList);
    alert("할일이 등록되었습니다.");
    setInputText("");
  }

  const addTravel = async() => {
     if(inputText === "") {
      alert("입력된 값이 없습니다.");
      return; 
    }

    const trimmedText = inputText.trim();

    const newTravel = {[Date.now()] : {text: trimmedText, work: working}};
    const travelList = Object.assign({}, travels, newTravel);

    await saveTravels(travelList);
    setTravels(travelList);
    alert("여행지가 등록되었습니다.");
    setInputText("");
  }

  const saveTodos = async (toSave) => {
    await AsyncStorage.setItem("@toDos", JSON.stringify(toSave))
  };

  const saveTravels = async (toSave) => {
    await AsyncStorage.setItem("@travels", JSON.stringify(toSave))
  };

  const loadData = async() => {
    const t = await AsyncStorage.getItem("@toDos");
    const v = await AsyncStorage.getItem("@travels");

    if(t) setToDos(JSON.parse(t));
    if(v) setTravels(JSON.parse(v));
    
  }

  useEffect(()=> {
    loadData();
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
              value={inputText}
              placeholder={working ? 'Add a ToDo' : 'Where do you want to go?'}
              keyboardType='default'
              placeholderTextColor="grey"
              returnKeyType='done'
              onSubmitEditing={working ? addTodo : addTravel}
            >
            </TextInput>
          </View>
          <ScrollView>
            {Object.keys(working ? toDos : travels).length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>등록된 {working ? '해야 할 일이' : '여행지가'} 없습니다.</Text>
              </View>
            ) : (
              Object.keys(working ? toDos : travels).map((key) => {
              const item = (working ? toDos[key] : travels[key]);
              
              return (
                <View style={styles.toDo} key={key}>
                    <Text style={styles.toDoText}>{item.text}</Text>
                </View>
              )
              })
            )}
          </ScrollView>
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
    marginVertical: 20,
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
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 15
  },
  toDoText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500"
  },
});
