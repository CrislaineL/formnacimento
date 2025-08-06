// Importa os hooks e componentes básicos do React Native
import { useState } from "react"; 
import { View, Text, Button, StyleSheet } from "react-native"; 
import { TextInput } from "react-native-gesture-handler"; 

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent: "center",
   
  },
  title:{
    fontSize: 24,
    fontWeight: "bold",
    margin:20,
    color: "#398fffff"
  },
  text:{
    fontSize:16,
    color:"#ff0000ff"
  },
   input:{
    borderColor:"#2693dbff",
    borderWidth:1,
    padding:10,
    margin:10,
    borderRadius:5,
    fontSize: 16
   }
});


export default function Index() {
  const [nome, setNome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [resultado, setResultado] = useState("");
  const calcularIdade = (data: string): number | null => {
  
    const partes = data.split("/");
    if (partes.length !== 3) return null;
    const dia = parseInt(partes[0]);
    const mes = parseInt(partes[1]) - 1; 
    const ano = parseInt(partes[2]);
    const nascimento = new Date(ano, mes, dia);
    const hoje = new Date();

    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mesAtual = hoje.getMonth();
    const diaAtual = hoje.getDate();

    if (mesAtual < mes || (mesAtual === mes && diaAtual < dia)) {
      idade--; 
    }

    return idade;
  };


  const classificarPessoa = (idade: number): string => {
    if (idade < 0 || isNaN(idade)) return "Data inválida";

    if (idade <= 12) return "Criança";     
    if (idade <= 17) return "Jovem";   
    if (idade <= 59) return "Adulto"; 
    return "Idoso";                        
  };


  const verificar = () => {
    const idade = calcularIdade(dataNascimento);

    if (idade === null) {
      setResultado("Data de nascimento inválida. Use o formato DD/MM/AAAA.");
      return;
    }
    const classificacao = classificarPessoa(idade);
    setResultado(`${nome}, você tem ${idade} anos e é ${classificacao}.`);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verificador de Idade</Text>

      <TextInput
        placeholder="Digite seu nome"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Digite sua data de nascimento(DD/MM/AAAA)"
        style={styles.input}
        value={dataNascimento}
        onChangeText={setDataNascimento}
        keyboardType="numeric" 
      />

      <Button title="Verificar" 
      onPress={verificar}
       />
       <Text style={styles.text}>{resultado}</Text>
    </View>
  );
}
