// src/screens/CalendarioAgenda.tsx
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { Calendar } from "react-native-calendars";
import { useStaff } from "../hooks/UseStaff";
import { useAppointments } from "../hooks/UseAppointments";
import AppointmentCard from "../components/AppointmentCard";
import { useAuth } from "../context/AuthContext";

export default function CalendarioAgenda({ navigation }: any) {
  const today = new Date().toISOString().slice(0, 10);
  const [selectedDate, setSelectedDate] = useState<string>(today);
  const [selectedStaff, setSelectedStaff] = useState<string | undefined>(undefined);
  const { staff } = useStaff();
  const { appointments, loading } = useAppointments(selectedDate, selectedStaff);
  const { user } = useAuth();

  return (
    <View style={{ flex: 1 }}>
      <Calendar
        onDayPress={(d) => setSelectedDate(d.dateString)}
        markedDates={{ [selectedDate]: { selected: true } }}
      />

      <View style={styles.staffRow}>
        <TouchableOpacity onPress={() => setSelectedStaff(undefined)} style={[styles.staffBtn, !selectedStaff && styles.staffBtnActive]}>
          <Text>Todos</Text>
        </TouchableOpacity>
        <FlatList horizontal data={staff} keyExtractor={(i:any)=>i.id} renderItem={({item}:{item:any})=>(
          <TouchableOpacity onPress={()=>setSelectedStaff(item.id)} style={[styles.staffBtn, selectedStaff===item.id && styles.staffBtnActive]}>
            <Text>{item.name}</Text>
          </TouchableOpacity>
        )} />
      </View>

      <View style={{ flex: 1, padding: 12 }}>
        <Text style={{ fontWeight: "700", marginBottom: 8 }}>Agendamentos — {selectedDate}</Text>

        {loading ? <Text>Carregando...</Text> : (
          <FlatList data={appointments} keyExtractor={(i:any)=>i.id} renderItem={({item}:{item:any})=>(
            <AppointmentCard item={item} onPressEdit={()=>navigation.navigate("EditAppointment",{id:item.id})} />
          )} ListEmptyComponent={<Text>Nenhum agendamento</Text>} />
        )}
      </View>

      <TouchableOpacity style={styles.newBtn} onPress={() => navigation.navigate("NewAppointment", { date: selectedDate, staffId: selectedStaff })}>
        <Text style={{ color: "#fff", fontWeight: "700" }}>+ Novo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  staffRow: { flexDirection: "row", padding: 8, alignItems: "center" },
  staffBtn: { padding: 8, borderWidth: 1, borderRadius: 8, marginRight: 8 },
  staffBtnActive: { backgroundColor: "#eef2ff", borderColor: "#6366f1" },
  newBtn: { position: "absolute", right: 16, bottom: 24, backgroundColor: "#10b981", padding: 14, borderRadius: 30 }
});
