import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useAuth } from "../context/AuthContext";

export default function Login({ navigation }: any) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  async function handleLogin() {
    const { error } = await signIn(email, senha);
    if (error) alert(error.message);
  }

  return (
    <View style={{ padding: 20, marginTop: 80 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold" }}>Login</Text>

      <TextInput placeholder="Email" style={{ borderWidth: 1, padding: 10 }} onChangeText={setEmail} />
      <TextInput placeholder="Senha" secureTextEntry style={{ borderWidth: 1, padding: 10, marginTop: 10 }} onChangeText={setSenha} />

      <TouchableOpacity onPress={handleLogin} style={{ marginTop: 20, backgroundColor: "black", padding: 12 }}>
        <Text style={{ color: "white", textAlign: "center" }}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Cadastro")} style={{ marginTop: 20 }}>
        <Text>Não tem conta? Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}
