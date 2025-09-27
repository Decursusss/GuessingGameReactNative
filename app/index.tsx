import { Text, View, TextInput, Button, Alert, StyleSheet, TouchableOpacity } from "react-native";
import {useState, useEffect} from 'react';
import { useRouter } from 'expo-router';
import CustomButton from "@/components/CustomButton";
import Title from "@/components/Title";
import Test from "@/apiServices/test";

export default function Index() {
  const [number, setNumber] = useState('')
  const router = useRouter();

  const changeNumberValue = (value) => {
    setNumber(value)
  }

  const reset = async () => {
    setNumber('')
    const data = await Test()
    console.log(data)
  }

  const confirm = () => {
    if(number === ""){
      Alert.alert("Enter the number")
      return
    }

    const parsedNumber = Number(number);
    
    if(!parsedNumber){
      Alert.alert("Number not text")
      return
    }
    
    if(parsedNumber <= 0 || parsedNumber > 100){
      Alert.alert("Enter the number from 1 to 100")
      return
    }

    router.push({
      pathname: '/guesingGame',
      params: { selectedNumber: parsedNumber }
    });
  }

  return (
    <View style={style.mainContainer}>
      <Title text={"Guess My Number"}/>
      <View style={style.enterContainer}>
        <Text style={style.enterNumber}>Enter a Number</Text>
        <TextInput style={style.inputNumber} inputMode="numeric" maxLength={3} placeholder=" " value={number} onChangeText={changeNumberValue} keyboardType="numeric" />
        <View style={style.buttonRows}>
          <CustomButton buttonText={"Reset"} function={reset}/>
          <CustomButton buttonText={"Confirm"} function={confirm} />
        </View>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  mainContainer:{
    justifyContent: 'center',
    flex:1,
    backgroundColor: "#a0caf1"
  },
  enterContainer:{
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
    backgroundColor: '#be5b62',
    marginLeft: 20,
    marginRight: 20,
    borderRadius: 10,
    paddingVertical: 40,
  },
  enterNumber: {
    fontSize: 30,
    color: '#f3cb5e',
    marginBottom: 10,
    marginTop: 10
  },
  inputNumber: {
    borderBottomColor: '#f3cb5e',
    borderBottomWidth: 2,
    marginBottom: 20,
    color: '#f3cb5e',
    fontSize: 30,
    padding:5
  },
  buttonRows: {
    flexDirection:'row',
    gap: 10,
    marginBottom: 10
  },
})