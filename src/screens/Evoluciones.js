import { View, Text, FlatList, Image, TouchableOpacity } from "react-native";
import React from "react";
import styles from '../../styles/style';

const Evoluciones = ({ route, navigation }) => {
  const { evolucionDetalles } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Evoluciones</Text>

      <FlatList
        data={evolucionDetalles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.evolutionContainer}>
            <Text style={styles.evolutionText}>{item.name.toUpperCase()}</Text>
            <Image source={{ uri: item.image }} style={styles.evolutionImage} />
          </View>
        )}
      />

      <TouchableOpacity 
        style={styles.responsiveButton} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Regresar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Evoluciones;
