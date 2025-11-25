import { View, Text, TextInput, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

export default function Agendamento({ navigation }: any) {
  const [nome, setNome] = useState("");
  const [servico, setServico] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const { session } = useAuth();

  async function salvarAgendamento() {
    const { error } = await supabase.from("agendamentos").insert({
      user_id: session.user.id,
      nomeCliente: nome,
      servico,
      data,
      hora
    });

    if (error) alert(error.message);
    else alert("Agendado com sucesso!");
  }

  return (
    <View style={{ padding: 20, marginTop: 40 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Novo Agendamento</Text>

      <TextInput placeholder="Nome" style={{ borderWidth: 1, padding: 12 }} onChangeText={setNome} />
      <TextInput placeholder="Serviço" style={{ borderWidth: 1, padding: 12, marginTop: 10 }} onChangeText={setServico} />
      <TextInput placeholder="Data (AAAA-MM-DD)" style={{ borderWidth: 1, padding: 12, marginTop: 10 }} onChangeText={setData} />
      <TextInput placeholder="Hora (HH:MM)" style={{ borderWidth: 1, padding: 12, marginTop: 10 }} onChangeText={setHora} />

      <TouchableOpacity onPress={salvarAgendamento} style={{ marginTop: 20, backgroundColor: "black", padding: 12 }}>
        <Text style={{ color: "white", textAlign: "center" }}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Admin")} style={{ marginTop: 20 }}>
        <Text style={{ textAlign: "center" }}>Ir para Admin</Text>
      </TouchableOpacity>
    </View>
  );
}
