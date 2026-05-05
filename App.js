import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TouchableWithoutFeedback, TextInput, KeyboardAvoidingView, Platform, Keyboard, ScrollView, Alert, Modal } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { theme } from './color';
import { useEffect, useState } from 'react';
import { Fontisto, AntDesign } from '@expo/vector-icons';

export default function App() {

  /* 상수 */
  const WORK_STORAGE_KEY = "@toDos";
  const TRAVEL_STORAGE_KEY = "@travels";
  const LAST_MENU_STORAGE_KEY = "@menuKey";

  /* 변수 */
  const [working, setWorking] = useState(true);
  const [inputText, setInputText] = useState("");
  const [toDos, setToDos] = useState({});
  const [travels, setTravels] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [editingKey, setEditingKey] = useState("");
  const [editText, setEditText] = useState("");

  /* 함수 */
  const work = () => {
    setWorking(true);
    setInputText("");
    saveLastMenuTab("WORK");
  }
  const travel = () => {
    setWorking(false);
    setInputText("");
    saveLastMenuTab("TRAVEL");
  }
  const onChangeText = (payload) => setInputText(payload);
  const saveLastMenuTab = async(stateParam) => {
    AsyncStorage.setItem(LAST_MENU_STORAGE_KEY, stateParam);
  }

  const addTodo = async() => {
    if(inputText === "") {
      alert("입력된 값이 없습니다.");
      return; 
    }

    const trimmedText = inputText.trim();

    const newTodo = {[Date.now()] : {text: trimmedText, work: working, success: false}};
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

    const newTravel = {[Date.now()] : {text: trimmedText, work: working, success: false}};
    const travelList = Object.assign({}, travels, newTravel);

    await saveTravels(travelList);
    setTravels(travelList);
    alert("여행지가 등록되었습니다.");
    setInputText("");
  }

  const saveTodos = async (toSave) => {
    await AsyncStorage.setItem(WORK_STORAGE_KEY, JSON.stringify(toSave))
  };

  const saveTravels = async (toSave) => {
    await AsyncStorage.setItem(TRAVEL_STORAGE_KEY, JSON.stringify(toSave))
  };

  const deleteList = async(key) => {
    Alert.alert("완료","완료 처리하시겠습니까?", [
      {
        text: "취소"
      },
      {
        text: "완료",
        onPress: async() => {
          if(working) {
            const newTodos = {...toDos};
            newTodos[key].success = true;
            setToDos(newTodos);
            await saveTodos(newTodos);
          } else {
            const newTravels = {...travels};
            newTravels[key].success = true;
            setTravels(newTravels);
            await saveTravels(newTravels);
          }
        },
        style: "destructive"
      }
    ])
  }

  const cacelComplete = async(key) => {
    if(key === "") {
      return;
    }
    Alert.alert("확인","미완료 처리하시겠습니까?", 
      [
        {
          text:"취소"
        },
        {
          text: "확인",
          onPress: async()=>{
            const item = working ? await AsyncStorage.getItem(WORK_STORAGE_KEY) : await AsyncStorage.getItem(TRAVEL_STORAGE_KEY);
            const Objects = await JSON.parse(item);
            const newItem = {...Objects};
            newItem[key] = {...newItem[key], success:false}
            if(working) {
              await saveTodos(newItem);
              setToDos(newItem);
            } else {
              await saveTravels(newItem);
              setTravels(newItem);
            }
          }
        }
      ]
    )
  }

  const editModalOpen = (key, text) => {
    setEditingKey(key);
    setEditText(text);
    setModalVisible(true);
  }

  const updateContent = async() => {
    if(editText.trim() === "") {
      return ;
    }

    if(working) {
      const newTodos = {...toDos};
      newTodos[editingKey] = {...newTodos[editingKey], text:editText};
      setToDos(newTodos);
      await saveTodos(newTodos);
    } else {
      const newTravel = {...travels};
      newTravel[editingKey] = {...newTravel[editingKey], text:editText};
      setTravels(newTravel);
      await saveTravels(newTravel);
    }

    setModalVisible(false);
    setEditText("");
    setEditingKey("");
    
  }

  const loadData = async() => {
    const t = await AsyncStorage.getItem(WORK_STORAGE_KEY);
    const v = await AsyncStorage.getItem(TRAVEL_STORAGE_KEY);
    const a = await AsyncStorage.getItem(LAST_MENU_STORAGE_KEY);

    if(t) setToDos(JSON.parse(t));
    if(v) setTravels(JSON.parse(v));

    if(a === "WORK") {
      work();
    } else {
      travel();
    }
    
  }

  useEffect(()=> {
    loadData();
  }, [])

  return (
    <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar style="light" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalCenteredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalTitle}>내용 수정</Text>
              
              <TextInput
                style={styles.modalInput}
                onChangeText={(text) => setEditText(text)}
                value={editText}
                returnKeyType="done"
              />

              <View style={styles.modalBtnContainer}>
                <TouchableOpacity style={styles.modalBtn} onPress={() => setModalVisible(false)}>
                  <Text style={styles.modalBtnText}>취소</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{...styles.modalBtn, backgroundColor: theme.bg}} onPress={updateContent}>
                  <Text style={{...styles.modalBtnText, color: "white"}}>수정</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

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
                    <TouchableOpacity onPress={()=>editModalOpen(key, item.text)} style={{flex: 1}}>
                      <Text style={{...styles.toDoText, textDecorationLine : item.success ? 'line-through' : 'none'}}>{item.text}</Text>
                    </TouchableOpacity>
                    {item.success ? (
                      <TouchableOpacity>
                        <AntDesign name="check-circle" size={18} color="black" onPress={()=>{cacelComplete(key)}}/>
                      </TouchableOpacity>
                    ) : (
                      <TouchableOpacity onPress={()=>{deleteList(key)}}>
                        <Fontisto name="trash" size={18}></Fontisto>
                      </TouchableOpacity>
                    )}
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
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  toDoText: {
    color: "white",
    fontSize: 16,
    fontWeight: "500"
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },
  modalInput: {
    width: "100%",
    backgroundColor: "#eee",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 25,
  },
  modalBtnContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  modalBtn: {
    flex: 0.48, // 버튼 두 개가 나란히 오도록
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#ddd",
  },
  modalBtnText: {
    fontSize: 16,
    fontWeight: "600",
  },
  modalCenteredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)", // 배경을 어둡게
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    width: "80%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalInput: {
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: theme.grey,
    marginBottom: 20,
    fontSize: 18,
    padding: 5,
  }
});
