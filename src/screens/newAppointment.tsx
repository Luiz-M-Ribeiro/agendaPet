import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { supabase } from "../lib/supabase";
import { useStaff } from "../hooks/UseStaff";
import { useAuth } from "../context/AuthContext";

export default function NewAppointment({ route, navigation }: any) {
  const { date, staffId } = route.params ?? {};
  const { staff } = useStaff();
  const { session } = useAuth();

  const [nomeCliente, setNomeCliente] = useState("");
  const [nomePet, setNomePet] = useState("");
  const [servico, setServico] = useState("");
  const [selectedStaff, setSelectedStaff] = useState<string | undefined>(staffId);
  const [selectedDate, setSelectedDate] = useState(date ?? new Date().toISOString().slice(0,10));
  const [hora, setHora] = useState("09:00");
  const [showTime, setShowTime] = useState(false);

  const handleSave = async () => {
    if (!nomeCliente || !nomePet || !servico || !selectedStaff) return Alert.alert("Preencha todos os campos");
    const { error } = await supabase.from("agendamentos").insert([{
      user_id: session?.user?.id ?? null,
      staff_id: selectedStaff,
      nome_cliente: nomeCliente,
      nome_pet: nomePet,
      servico,
      data: selectedDate,
      hora,
      duracao_minutes: 60,
      status: 'agendado'
    }]);
    if (error) return Alert.alert("Erro", error.message);
    Alert.alert("Agendado!");
    navigation.goBack();
  };

  return (
    <View style={{padding:16}}>
      <Text style={{fontWeight:'700', fontSize:18}}>Novo Agendamento — {selectedDate}</Text>

      <TextInput placeholder="Nome do cliente" style={styles.input} onChangeText={setNomeCliente} value={nomeCliente} />
      <TextInput placeholder="Nome do pet" style={styles.input} onChangeText={setNomePet} value={nomePet} />
      <TextInput placeholder="Serviço" style={styles.input} onChangeText={setServico} value={servico} />

      <Text style={{marginTop:6}}>Funcionário</Text>
      <Picker selectedValue={selectedStaff} onValueChange={(v) => setSelectedStaff(v)}>
        <Picker.Item label="Selecione" value={undefined} />
        {staff.map((s:any)=> <Picker.Item key={s.id} label={s.name} value={s.id} />)}
      </Picker>

      <TouchableOpacity onPress={()=>setShowTime(true)} style={styles.timeBtn}>
        <Text>Hora: {hora}</Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={showTime}
        mode="time"
        onConfirm={(d)=> { setHora(d.toTimeString().slice(0,5)); setShowTime(false); }}
        onCancel={()=>setShowTime(false)}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={{color:'#fff', textAlign:'center'}}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth:1, padding:8, borderRadius:6, marginTop:8 },
  timeBtn: { padding:10, borderWidth:1, borderRadius:6, marginTop:8 },
  saveBtn: { backgroundColor:'#10b981', padding:12, borderRadius:8, marginTop:12 }
});
