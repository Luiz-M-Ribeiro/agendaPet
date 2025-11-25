import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "./pages/Login";
import Cadastro from "./pages/Register";
import CalendarioAgenda from "./screens/calendarioAgenda";
import NewAppointment from "./screens/newAppointment";
import EditAppointment from "./screens/editAppointment";
import AdminDashboard from "./screens/adminDashboard";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ActivityIndicator, View } from "react-native";

const Stack = createNativeStackNavigator();

function AppRoutes() {
  const { session, loading, user } = useAuth();
  if (loading) return <View style={{flex:1,justifyContent:'center'}}><ActivityIndicator /></View>;

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!session ? (
          <>
            <Stack.Screen name="Login" component={Login} options={{headerShown:false}} />
            <Stack.Screen name="Cadastro" component={Cadastro} />
          </>
        ) : (
          <>
            <Stack.Screen name="Agenda" component={CalendarioAgenda} />
            <Stack.Screen name="NewAppointment" component={NewAppointment} />
            <Stack.Screen name="EditAppointment" component={EditAppointment} />
            <Stack.Screen name="Admin" component={AdminDashboard} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function RoutesWrapper() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
