import CustomButton from "@/components/CustomButton";
import Title from "@/components/Title";
import { useLocalSearchParams, useRouter } from 'expo-router';
import {View, Text, Image, StyleSheet } from 'react-native';

export default function gameOver(){
    const props = useLocalSearchParams();
    const router = useRouter();

    const restartGame = () => {
        router.push({
            pathname:"/",
        })
    }

    return(
        <View style={style.mainScreen}>
            <Title text={"GAME OVER !"}/>
            <Image />
            <View>
                <Text>Your Phone needed {props.stepsExecuted} rounds</Text>
                <Text>to guess the number {props.guessingNumberWas}.</Text>
            </View>
            <CustomButton buttonText={"Start New Game"} function={restartGame}/>
        </View>
    )
}

const style = StyleSheet.create({
    mainScreen:{
        flexDirection: 'column',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 45,
        backgroundColor: "#a0caf1"
    }
})