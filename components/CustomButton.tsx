import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CustomButton = (props) => {
  return (
    <TouchableOpacity style={styles.button} onPress={props.function}>
      <Text style={styles.text}>{props.buttonText}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#702b45',  // full background color
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: 150,                  // set custom width
    alignItems: 'center',        // center the text
  },
  text: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default CustomButton;
