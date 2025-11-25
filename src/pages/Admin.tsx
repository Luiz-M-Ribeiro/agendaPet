import { View, Text, TouchableOpacity, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

export default function Admin() {
  const [lista, setLista] = useState([]);
  const { signOut } = useAuth();

  async function carregar() {
    let { data, error } = await supabase
      .from("agendamentos")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setLista(data as any);
  }

  async function deletar(id: string) {
    await supabase.from("agendamentos").delete().eq("id", id);
    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <View style={{ padding: 20, marginTop: 40 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Administração</Text>

      <FlatList
        data={lista}
        keyExtractor={(item: any) => item.id}
        renderItem={({ item }: any) => (
          <View style={{ padding: 12, borderWidth: 1, marginTop: 10 }}>
            <Text>Cliente: {item.nomeCliente}</Text>
            <Text>Serviço: {item.servico}</Text>
            <Text>Data: {item.data}</Text>
            <Text>Hora: {item.hora}</Text>

            <TouchableOpacity onPress={() => deletar(item.id)} style={{ marginTop: 10, backgroundColor: "red", padding: 6 }}>
              <Text style={{ color: "white", textAlign: "center" }}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TouchableOpacity onPress={signOut} style={{ marginTop: 20, backgroundColor: "black", padding: 10 }}>
        <Text style={{ color: "white", textAlign: "center" }}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}
