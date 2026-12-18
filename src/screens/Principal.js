import React from "react";
import { View, Text, Image, TouchableOpacity} from "react-native";
import { useFonts, PressStart2P_400Regular } from "@expo-google-fonts/press-start-2p";
import AppLoading from "expo-app-loading";
import styles from '../../styles/style';

const Principal = ({ navigation }) => {
    let [fontsLoaded] = useFonts({ PressStart2P_400Regular });

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>POKEDEX</Text>
      <Image source={require("../../assets/pokemon.png")} style={styles.image} />
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Secundario")}> 
        <Text style={styles.buttonText}>INICIAR</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Principal;


