import { Pressable } from "react-native";

export const Botao = (props) => {
    return(
        <Pressable style={style.botao}>
            <Text style={StyleSheet.botao}>
                {tituloBotao}
            </Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
  botao:{
    backgroundColor: '#00AAEF',
    borderTopEndRadius: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingVertical: 10,
    widht: '70%',
    alignItems: 'center', 


  },
  textoBotao:{

    color: '#FFFFFF',
    fontSise: 16
  
  }

})