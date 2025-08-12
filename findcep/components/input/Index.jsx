import { TextInput, Text, View } from "react-native"

export default Input = () => {
    return 
    <View>
        <Text>CEP</Text>
        <TextInput></TextInput>
    </View>
}


const styles = StyleSheet.create({ 
  campoInput:{
    widht: '70%'
  }, 
  input:{
    borderBottomWidth: 1, 
    borderbottomColor: '#939393',
    color: '#939393',
    padding: 5,
    outlineStyle: 'none'
  }


})