import { Stack } from "expo-router";
import {View, StyleSheet} from 'react-native';

export default function Layout() {
  return (
    <View style={style.mainContainer}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="guesingGame" options={{ title: "Guess Game" }} />
        <Stack.Screen name="gameOver" options={{title: "Game Over"}} />
      </Stack>
    </View>
  );
}

const style = StyleSheet.create({
  mainContainer:{
    flex:1,
    backgroundColor: "#a0caf1"
  }
})