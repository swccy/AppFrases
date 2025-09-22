import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useState } from "react";

const frases = [
  "Acredite em você",
  "Tudo é possível",
  "Pequenos também sobem montanhas"
];

export default function App() {
  const [fraseAtual, setFraseAtual] = useState("Toque em 'Gerar' para ver uma frase");

  const gerarFrase = () => {
    const indice = Math.floor(Math.random() * frases.length);
    setFraseAtual(frases[indice]);
  };

  const limparFrase = () => {
    setFraseAtual("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Frases Motivacionais</Text>
      <View style={styles.card}>
        <Text style={styles.frase}>{fraseAtual}</Text>
      </View>
      <View style={styles.caixaBtn}>
        <Pressable style={styles.btn} onPress={gerarFrase}>
          <Text style={[styles.btn2, styles.textoBtn]}>Gerar</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={limparFrase}>
          <Text style={styles.textoBtn}>Limpar</Text>
        </Pressable>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },

  titulo: {
    fontSize: 35,
    fontWeight: "700",
    marginBottom: 16,
    color: "white",
  },

  card: {
    width: "30%",
    minHeight: 140,
    backgroundColor: "gray",
    borderRadius: 5,
    padding: 18,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },

  frase: {
    fontSize: 29,
    textAlign: "center",
    color: "white"
  },

  caixaBtn: {
    flexDirection: "row",
    width: "25%",
    marginTop: 20,
  },

  btn: {
    flex: 1,
    marginHorizontal: 6,
    paddingVertical: 14,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "red"
  },
  
  textoBtn: {
    color: "white",
    fontWeight: "700",
  },

  btn2: {
    color: "green"
  },
});
