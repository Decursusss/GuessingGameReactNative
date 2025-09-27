import { View, Text, StyleSheet } from 'react-native';

const Title = (props) => {
    return(
        <View style={style.headerContainer}>
            <Text style={style.guesMyNumber}>{props.text}</Text>
        </View>
    )
}

export default Title;

const style = StyleSheet.create({
    headerContainer:{
    justifyContent: 'center',
    alignContent: 'center',
  },
  guesMyNumber:{
    marginBottom: -50,
    borderColor: 'white',
    borderWidth: 4,
    paddingVertical: "5%",
    paddingHorizontal: "15%",
    fontSize: 25,
    fontWeight: 'bold',
    marginLeft: 'auto',
    marginRight: 'auto'
  },
})