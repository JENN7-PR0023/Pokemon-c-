import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import styles from '../../styles/style';

const Secundario = ({ navigation }) => {
  const [search, setSearch] = useState("");
  const [pokemonDatos, setPokemonDatos] = useState(null);
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!search.trim()) {
      Alert.alert("Error", "Ingresa un nombre de Pokémon.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`);
      if (!response.ok) {
        throw new Error("Pokémon no encontrado");
      }
      const data = await response.json();
      setPokemonDatos(data);
      setLoading(false);
      console.log("Pokémon encontrado:", data);
      navigation.navigate("Terceario", { pokemonDatos: data });

      
      

    } catch (error) {
      setLoading(false); 
      Alert.alert("Error", "No se encontró el Pokémon.");
      setPokemonDatos(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokédex</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Buscar Pokémon..."
        placeholderTextColor="#555"
        value={search}
        onChangeText={setSearch}
      />
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Regresar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Text style={styles.buttonText}>Buscar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Secundario;
