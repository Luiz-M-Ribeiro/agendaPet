import React, { useEffect, useState } from "react";
import { View, TextInput, TouchableOpacity, Alert, Text } from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { supabase } from "../lib/supabase";

export default function EditAppointment({ route, navigation }: any) {
  const { id } = route.params;
  const [appointment, setAppointment] = useState<any>(null);
  const [showTime, setShowTime] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("agendamentos").select("*").eq("id", id).single();
      setAppointment(data);
    })();
  }, [id]);

  const save = async () => {
    const { error } = await supabase.from("agendamentos").update(appointment).eq("id", id);
    if (error) return Alert.alert("Erro", error.message);
    Alert.alert("Atualizado");
    navigation.goBack();
  };

  const remove = async () => {
    const { error } = await supabase.from("agendamentos").delete().eq("id", id);
    if (error) return Alert.alert("Erro", error.message);
    Alert.alert("Excluído");
    navigation.goBack();
  };

  if (!appointment) return <Text>Carregando...</Text>;

  return (
    <View style={{padding:16}}>
      <TextInput value={appointment.nome_cliente} onChangeText={(t)=>setAppointment((s:any)=>({...s, nome_cliente:t}))} />
      <TextInput value={appointment.nome_pet} onChangeText={(t)=>setAppointment((s:any)=>({...s, nome_pet:t}))} />
      <TextInput value={appointment.servico} onChangeText={(t)=>setAppointment((s:any)=>({...s, servico:t}))} />

      <TouchableOpacity onPress={()=>setShowTime(true)} style={{padding:8, borderWidth:1, marginTop:8}}>
        <Text>Hora: {appointment.hora}</Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={showTime}
        mode="time"
        onConfirm={(d)=> { setAppointment((s:any)=>({...s, hora:d.toTimeString().slice(0,5)})); setShowTime(false); }}
        onCancel={()=>setShowTime(false)}
      />

      <TouchableOpacity onPress={save} style={{backgroundColor:'#2563eb', padding:10, marginTop:8}}><Text style={{color:'#fff'}}>Salvar</Text></TouchableOpacity>
      <TouchableOpacity onPress={remove} style={{backgroundColor:'#ef4444', padding:10, marginTop:8}}><Text style={{color:'#fff'}}>Excluir</Text></TouchableOpacity>
    </View>
  );
}
