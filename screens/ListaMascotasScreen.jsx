import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";

import COLORS from "../theme/colors";
import MascotaCard from "../components/MascotaCard";

const mascotas = [
  {
    id: "1",
    nombre: "Firulais",
    tipo: "Perro",
    raza: "Criollo",
    lugar: "Centro",
    fecha: "05 Jul 2026",
    imagen: "https://placedog.net/500/300?id=1",
  },
  {
    id: "2",
    nombre: "Michi",
    tipo: "Gato",
    raza: "Negro",
    lugar: "Altozano",
    fecha: "06 Jul 2026",
    imagen: "https://placekitten.com/500/300",
  },
];

export default function ListaMascotasScreen({ navigation }) {
  const [buscar, setBuscar] = useState("");

  const filtradas = mascotas.filter((m) =>
    m.nombre.toLowerCase().includes(buscar.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.primaryDark, COLORS.primary]}
        style={styles.header}
      >
        <Text style={styles.titulo}>Mascotas Perdidas</Text>

        <View style={styles.search}>
          <MaterialIcons name="search" size={22} color="#94A3B8" />

          <TextInput
            placeholder="Buscar mascota..."
            placeholderTextColor="#94A3B8"
            value={buscar}
            onChangeText={setBuscar}
            style={styles.input}
          />
        </View>
      </LinearGradient>

      <View style={styles.filtros}>
        <TouchableOpacity style={styles.filtroActivo}>
          <Text style={styles.textoActivo}>Todos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filtro}>
          <Text>Fecha</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filtro}>
          <Text>Perros</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.filtro}>
          <Text>Gatos</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filtradas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MascotaCard mascota={item} navigation={navigation} />
        )}
        contentContainerStyle={{
          padding: 15,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  titulo: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  search: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 50,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },

  filtros: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 15,
  },

  filtro: {
    backgroundColor: "#FFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 2,
  },

  filtroActivo: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },

  textoActivo: {
    color: "#FFF",
    fontWeight: "bold",
  },
});