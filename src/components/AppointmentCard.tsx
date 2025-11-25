import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const AppointmentCard = ({ item, onPressEdit }: any) => {
  return (
    <View style={s.card}>
      <View style={{flexDirection:'row', justifyContent:'space-between'}}>
        <Text style={{fontWeight:'700'}}>{item.hora} — {item.nome_pet ?? item.nome_pet}</Text>
        <View style={{flexDirection:'row', gap:8}}>
          <TouchableOpacity onPress={onPressEdit} style={s.btn}><Text style={{color:'#fff'}}>Editar</Text></TouchableOpacity>
        </View>
      </View>
      <Text>{item.nome_cliente} • {item.servico}</Text>
      {item.observacoes ? <Text style={{color:'#555'}}>Obs: {item.observacoes}</Text> : null}
    </View>
  );
};

export default AppointmentCard;

const s = StyleSheet.create({
  card: { padding: 10, borderRadius: 8, borderWidth: 1, borderColor: "#eee", marginBottom: 8 },
  btn: { backgroundColor: "#2563eb", padding: 6, borderRadius: 6 }
});
