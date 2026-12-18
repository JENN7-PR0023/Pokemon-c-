import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import styles from '../../styles/style';

const Terceario = ({ route, navigation }) => {
  const { pokemonDatos } = route.params;



  const handleGoToEvolutions = async () => {
    try {
      const especies = await fetch(pokemonDatos.species.url);
      const especiesDatos = await especies.json();

      const evolucionResp = await fetch(especiesDatos.evolution_chain.url);
      const evolucionDatos = await evolucionResp.json();

      const evoluciones = [];
      let evo = evolucionDatos.chain;

      while (evo) {
        evoluciones.push({
          name: evo.species.name,
          url: `https://pokeapi.co/api/v2/pokemon/${evo.species.name}`,
        });
        evo = evo.evolves_to[0]; 
      }

      const evolucionDetalles = await Promise.all(
        evoluciones.map(async (t) => {
          const tRespuesta = await fetch(t.url);
          const tDatos = await tRespuesta.json();
          return {
            name: t.name,
            image: tDatos.sprites.front_default,
            id: tDatos.id,
          };
        })
      );

      navigation.navigate("Evoluciones", { evolucionDetalles });

    } catch (error) {
      console.error("Error obteniendo evoluciones:", error);
    }
  };




  return (
    <View style={styles.container}>
      {pokemonDatos && (
        <View style={styles.contenidoTerceario}>
          <Text style={styles.title}>{pokemonDatos.name.toUpperCase()}</Text>
          <Image
            style={styles.imagenApi}
            source={{ uri: pokemonDatos.sprites.front_default }}
          />
          <Text style={styles.pokemonText}>Nombre: {pokemonDatos.name}</Text>
          <Text style={styles.pokemonText}>Numero #: {pokemonDatos.id}</Text>
          <Text style={styles.pokemonText}>Altura: {pokemonDatos.height} centimetros</Text>
          <Text style={styles.pokemonText}>Peso: {pokemonDatos.weight} gramos</Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.button} onPress={handleGoToEvolutions}>
              <Text style={styles.buttonText}>Evoluciones </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
              <Text style={styles.buttonText}>Regresar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default Terceario;

