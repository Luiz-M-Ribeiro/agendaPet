import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function Cadastro({ navigation }: any) {
  const { signUp } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleCadastro() {
    const { error } = await signUp(email, senha);
    if (error) alert(error.message);
    else {
      alert("Conta criada!");
      navigation.navigate("Login");
    }
  }

  return (
    <View style={{ padding: 20, marginTop: 80 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold" }}>Criar Conta</Text>

      <TextInput placeholder="Email" style={{ borderWidth: 1, padding: 10 }} onChangeText={setEmail} />
      <TextInput placeholder="Senha" secureTextEntry style={{ borderWidth: 1, padding: 10, marginTop: 10 }} onChangeText={setSenha} />

      <TouchableOpacity onPress={handleCadastro} style={{ marginTop: 20, backgroundColor: "black", padding: 12 }}>
        <Text style={{ color: "white", textAlign: "center" }}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}
