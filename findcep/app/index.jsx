import { Text, View, StyleSheet, ImageBackground, Image } from "react-native";
import {Input} from '../components/input/input'
import { Botao} from '../components/botao/botao'
import { TextInput } from "react-native-gesture-handler";

export default function Index() {
  return (

    <>

    <ImageBackground source={(require('../assets/images/ImgFundo.png'))}
    style={styles.imgFundo}>
      <Image source={require('../assets/images/LogoFindCEP.png')}>
      </Image>

    </ImageBackground>
    
    <View style={styles.container}>
      <Text style={styles.label}>CEP</Text>
      <TextInput
      placeholder="0000-000"
      style={styles.input}
      maxLeght={8}
       ></TextInput>
       <Input/>
       <Botao tituloBotao='Consultar'/>
    </View>
    
    
    
    
    </>
  );
} 



//Estilos dos meus components: 
const style = StyleSheet.create({
  imgFundo: {
    flex: 1, 
    justifyContent: 'center',
    alignItens: 'center',
    widht: '100%',
    height: '100%',

  },
  logo: {
    widht: 100,
    height:120
  },
  container:{
    flex: 1.5,
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 50,
    gap: 40
  },
  titulo: {
    fontSize: 25
  }

}) 
