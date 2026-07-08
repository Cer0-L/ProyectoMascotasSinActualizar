import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SplashScreen({ navigation }) {

useEffect(()=>{

const tempo=setTimeout(()=>{

navigation.replace("Home")

},2500)

return ()=>clearTimeout(tempo)

},[])

return(

<LinearGradient

colors={["#1E40AF","#2563EB"]}

style={styles.container}

>

<Text style={styles.logo}>

🐾

</Text>

<Text style={styles.title}>

HUELLAS

</Text>

<Text style={styles.sub}>

Nunca dejes de buscar.

</Text>

</LinearGradient>

)

}

const styles=StyleSheet.create({

container:{

flex:1,

justifyContent:"center",

alignItems:"center"

},

logo:{

fontSize:90

},

title:{

fontSize:42,

fontWeight:"bold",

color:"#FFF"

},

sub:{

marginTop:10,

fontSize:18,

color:"#DBEAFE"

}

})