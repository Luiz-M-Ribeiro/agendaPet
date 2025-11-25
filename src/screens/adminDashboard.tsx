import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { supabase } from "../lib/supabase";

export default function AdminDashboard() {
  const [counts, setCounts] = useState<{total:number, hoje:number}>({total:0, hoje:0});
  const [lista, setLista] = useState<any[]>([]);

  const load = async () => {
    const { data: total } = await supabase.rpc('count_agendamentos_total'); // opcional: predefina RPC, se não use select count
    const today = new Date().toISOString().slice(0,10);
    const { data: hoje } = await supabase.from('agendamentos').select('*').eq('data', today);
    const { data: rows } = await supabase.from('agendamentos').select('*').order('created_at',{ascending:false}).limit(20);
    setLista(rows ?? []);
    setCounts({ total: (total?.count) ?? 0, hoje: (hoje ?? []).length });
  };

  useEffect(()=>{ load(); }, []);

  return (
    <View style={{padding:12}}>
      <Text style={{fontSize:20,fontWeight:'700'}}>Painel Admin</Text>
      <View style={{flexDirection:'row', justifyContent:'space-around', marginTop:12}}>
        <View><Text>Total</Text><Text style={{fontWeight:'700'}}>{counts.total}</Text></View>
        <View><Text>Hoje</Text><Text style={{fontWeight:'700'}}>{counts.hoje}</Text></View>
      </View>

      <Text style={{marginTop:12,fontWeight:'700'}}>Últimos agendamentos</Text>
      <FlatList data={lista} keyExtractor={(i:any)=>i.id} renderItem={({item}:{item:any})=>(
        <View style={{padding:8,borderWidth:1,marginTop:8}}><Text>{item.nome_cliente} — {item.servico} — {item.data} {item.hora}</Text></View>
      )} />
    </View>
  );
}
