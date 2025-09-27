import { View, Text, StyleSheet, Alert, FlatList } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Title from '@/components/Title';
import CustomButton from '@/components/CustomButton';
import { useState } from 'react';
import { useRouter } from 'expo-router';

export default function GuessingGame() {
  const { selectedNumber } = useLocalSearchParams();
  const [guessingNumber,setGuessingNumber] = useState(Math.floor(Math.random() * 100) + 1)
  const [lowestKnow,setLowestKnown] = useState(1);
  const [highestKnow, setHighestKnown] = useState(100);
  const [steps, setSteps] = useState(1);
  const [guessingData, setGuessingData] = useState([{
    id: Date.now().toString(),
    stepsExecuted: steps,
    guessed: guessingNumber
  }])
  const router = useRouter();

  const guessNewNumber = () =>{
    const newGuess = Math.floor(Math.random() * (highestKnow - lowestKnow)) + lowestKnow;
    setGuessingNumber(newGuess)
    let newData = {
        id: Date.now().toString(),
        stepsExecuted: steps,
        guessed: newGuess
    }

    setGuessingData([newData,...guessingData])

    if(newGuess === Number(selectedNumber)){
        router.push({
            pathname:"/gameOver",
            params:{stepsExecuted:steps, guessingNumberWas: newGuess}
        });
    }
  }

  const lower = () => {
    if(guessingNumber < Number(selectedNumber)){
        Alert.alert("Don't lie!", "You know that this is wrong")
        return
    }

    setHighestKnown(guessingNumber - 1);
    setSteps(steps+1)
    guessNewNumber()
  }

  const higher = () => {
    if(guessingNumber > Number(selectedNumber)){
        Alert.alert("Don't lie!", "You know that this is wrong")
        return
    }

    setLowestKnown(guessingNumber + 1);
    setSteps(steps+1)
    guessNewNumber()
  }

  return (
    <View style={style.mainContainer}>
      <Title text={"Opponent's Guess"} />
      <View style={{marginTop: 70, marginBottom: -60}}>
        <Text style={style.guessingNumber}>{guessingNumber}</Text>
      </View>
      <View style={style.enterContainer}>
        <Text style={style.enterNumber}>Higher or Lower ?</Text>
        <View style={style.buttonRows}>
          <CustomButton buttonText={"-"} function={lower}/>
          <CustomButton buttonText={"+"} function={higher} />
        </View>
      </View>
      <FlatList 
        style={{maxHeight: 250}}
        data={guessingData}
        renderItem={({item}) => 
            <View style={style.resultScreen}>
                <Text>#{item.stepsExecuted}</Text>
                <Text>Opponets guess: {item.guessed}</Text>
            </View>
        }
        keyExtractor={(item) => item.id}
      
      />
    </View>
  );
}

const style = StyleSheet.create({
  resultScreen:{
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: '#ccb655',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingHorizontal: 40,
    borderRadius: 30,
    paddingVertical: 10,
    gap: 150
  },
  guessingNumber:{
    justifyContent: 'center',
    color: 'yellow',
    borderWidth: 4,
    borderColor: 'yellow',
    marginLeft: 'auto',
    marginRight: 'auto',
    paddingVertical: 20,
    paddingHorizontal: 100,
    fontSize: 30
  },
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
    height: '30%',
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
  }
})