import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";

import COLORS from "../theme/colors";
import MascotaCard from "../components/MascotaCard";

const mascotaReciente = {
  id: "1",
  nombre: "Firulais",
  tipo: "Perro",
  raza: "Criollo",
  lugar: "Centro",
  fecha: "05 Jul 2026",
  imagen: "https://placedog.net/500/300?id=1",
};

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      {/* HEADER */}
      <LinearGradient
        colors={[COLORS.primaryDark, COLORS.primary]}
        style={styles.header}
      >
        <Text style={styles.logo}>🐾 PetFinder</Text>

        <Text style={styles.subtitulo}>
          Ayudemos a que más mascotas regresen a casa.
        </Text>
      </LinearGradient>

      {/* SEARCH AND FILTER */}
      <View style={styles.searchFilterContainer}>
        <View style={styles.searchBox}>
          <MaterialIcons
            name="search"
            size={24}
            color="#94A3B8"
          />

          <TextInput
            placeholder="Buscar mascota..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
        </View>

        <View style={styles.filtrosContainer}>
          <TouchableOpacity style={styles.filtroBadge}>
            <MaterialIcons name="pets" size={16} color={COLORS.primaryDark} style={{marginRight: 4}} />
            <Text style={styles.filtroText}>Raza</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filtroBadge}>
            <MaterialIcons name="date-range" size={16} color={COLORS.primaryDark} style={{marginRight: 4}} />
            <Text style={styles.filtroText}>Fecha</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filtroBadge}>
            <MaterialIcons name="color-lens" size={16} color={COLORS.primaryDark} style={{marginRight: 4}} />
            <Text style={styles.filtroText}>Color</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ESTADÍSTICAS */}

      <View style={styles.statsContainer}>

        <View style={styles.card}>
          <MaterialIcons
            name="pets"
            size={35}
            color={COLORS.primary}
          />

          <Text style={styles.numero}>245</Text>

          <Text style={styles.cardText}>
            Perdidas
          </Text>
        </View>

        <View style={styles.card}>
          <MaterialIcons
            name="favorite"
            size={35}
            color="#22C55E"
          />

          <Text style={styles.numero}>173</Text>

          <Text style={styles.cardText}>
            Encontradas
          </Text>
        </View>

      </View>

      {/* BOTONES */}

      <TouchableOpacity
        style={styles.boton}
        onPress={() => navigation.navigate("Mascotas")}
      >

        <MaterialIcons
          name="pets"
          size={24}
          color="white"
        />

        <Text style={styles.textoBoton}>
          Ver mascotas perdidas
        </Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.boton, styles.botonSecundario]}
        onPress={() => navigation.navigate("Registro")}
      >

        <MaterialIcons
          name="add-circle"
          size={24}
          color="white"
        />

        <Text style={styles.textoBoton}>
          Reportar mascota
        </Text>

      </TouchableOpacity>

      {/* MASCOTA RECIENTE (Foto del perro) */}
      <View style={styles.seccionRecientes}>
        <Text style={styles.tituloSeccion}>Vistos Recientemente</Text>
        <MascotaCard mascota={mascotaReciente} navigation={navigation} />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    paddingTop: 70,
    paddingBottom: 50,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 45,
    borderBottomRightRadius: 45,
    overflow: "hidden",
  },
  logo: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
  },
  subtitulo: {
    color: "#E0FFFF",
    marginTop: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  searchFilterContainer: {
    paddingHorizontal: 20,
    marginTop: -30,
    zIndex: 1,
  },
  searchBox: {
    backgroundColor: "white",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    height: 55,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  input: {
    marginLeft: 10,
    flex: 1,
    fontSize: 16,
  },
  filtrosContainer: {
    flexDirection: "row",
    marginTop: 15,
    justifyContent: "space-between",
  },
  filtroBadge: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
  },
  filtroText: {
    color: COLORS.text,
    fontWeight: "600",
    fontSize: 14,
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 25,
  },

  card: {
    backgroundColor: "white",
    width: "42%",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",

    elevation: 5,

    shadowColor: "#000",

    shadowOpacity: 0.15,

    shadowRadius: 6,

    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  numero: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.primaryDark,
    marginTop: 10,
  },

  cardText: {
    color: COLORS.textLight,
    marginTop: 5,
  },

  boton: {
    backgroundColor: COLORS.primary,
    marginHorizontal: 20,
    marginTop: 35,
    borderRadius: 18,
    height: 60,

    justifyContent: "center",
    alignItems: "center",

    flexDirection: "row",
  },

  botonSecundario: {
    backgroundColor: "#38BDF8",
    marginTop: 20,
  },

  textoBoton: {
    color: "white",
    fontWeight: "bold",
    marginLeft: 10,
    fontSize: 17,
  },

  seccionRecientes: {
    paddingHorizontal: 20,
    marginTop: 35,
    paddingBottom: 40,
  },

  tituloSeccion: {
    fontSize: 22,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 15,
  },

});