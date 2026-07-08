import React from "react";
import {
  View,
  Text,
 StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import COLORS from "../theme/colors";

export default function MascotaCard({ mascota, navigation }) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => navigation.navigate("Detalle", { mascota })}
    >
      {/* Imagen */}
      <View>
        <Image
          source={{ uri: mascota.imagen }}
          style={styles.imagen}
        />

        {/* Estado */}
        <View style={styles.estado}>
          <MaterialIcons name="warning" size={16} color="#FFF" />
          <Text style={styles.estadoTexto}> PERDIDO</Text>
        </View>

        {/* Favorito */}
        <TouchableOpacity style={styles.favorite}>
          <MaterialIcons
            name="favorite-border"
            size={24}
            color={COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Información */}
      <View style={styles.info}>
        <Text style={styles.nombre}>{mascota.nombre}</Text>

        <Text style={styles.raza}>
          {mascota.tipo} • {mascota.raza}
        </Text>

        <View style={styles.row}>
          <MaterialIcons
            name="location-on"
            size={18}
            color={COLORS.primary}
          />
          <Text style={styles.texto}>{mascota.lugar}</Text>
        </View>

        <View style={styles.row}>
          <MaterialIcons
            name="calendar-month"
            size={18}
            color={COLORS.primary}
          />
          <Text style={styles.texto}>{mascota.fecha}</Text>
        </View>

        <TouchableOpacity
          style={styles.boton}
          onPress={() => navigation.navigate("Detalle", { mascota })}
        >
          <Text style={styles.botonTexto}>
            Ver detalles
          </Text>

          <MaterialIcons
            name="arrow-forward-ios"
            size={18}
            color="#FFF"
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card:{
    backgroundColor:"#FFF",
    borderRadius:25,
    marginBottom:22,
    overflow:"hidden",

    elevation:6,

    shadowColor:"#000",

    shadowOpacity:0.12,

    shadowRadius:8,

    shadowOffset:{
      width:0,
      height:5
    }
  },

  imagen:{
    width:"100%",
    height:220
  },

  favorite:{
    position:"absolute",
    top:15,
    right:15,

    backgroundColor:"#FFF",

    width:42,

    height:42,

    borderRadius:21,

    justifyContent:"center",

    alignItems:"center",

    elevation:4
  },

  estado:{
    position:"absolute",

    left:15,

    bottom:15,

    flexDirection:"row",

    alignItems:"center",

    backgroundColor:"#EF4444",

    paddingHorizontal:14,

    paddingVertical:8,

    borderRadius:30
  },

  estadoTexto:{
    color:"#FFF",
    fontWeight:"bold",
    fontSize:12
  },

  info:{
    padding:18
  },

  nombre:{
    fontSize:24,
    fontWeight:"bold",
    color:COLORS.text
  },

  raza:{
    marginTop:5,
    color:COLORS.textLight,
    fontSize:16,
    marginBottom:15
  },

  row:{
    flexDirection:"row",
    alignItems:"center",
    marginBottom:10
  },

  texto:{
    marginLeft:6,
    color:COLORS.text,
    fontSize:15
  },

  boton:{
    marginTop:15,

    backgroundColor:COLORS.primary,

    borderRadius:15,

    height:50,

    justifyContent:"center",

    alignItems:"center",

    flexDirection:"row"
  },

  botonTexto:{
    color:"#FFF",
    fontWeight:"bold",
    fontSize:16,
    marginRight:8
  }

});