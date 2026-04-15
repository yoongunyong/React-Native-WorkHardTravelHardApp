import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, TouchableWithoutFeedback, TextInput, KeyboardAvoidingView, Platform, Keyboard } from 'react-native';
import { theme } from './color';
import { useState } from 'react';

export default function App() {

  /* 변수 */
  const [working, setWorking] = useState(true);
  const [text, setText] = useState("");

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
  const addTodo = (obj) => {
    const inputText = obj.nativeEvent.text;
    if(inputText === "") {
      console.log("입력된 값이 없습니다.");
      return ;
    }

    console.log("입력한 값은 다음과 같습니다 : ", inputText);
    alert(inputText);
  }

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
              onSubmitEditing={addTodo}
            >
            </TextInput>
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
  }
});
