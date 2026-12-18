import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#A8A878",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: width * 0.05,
    fontFamily: "PressStart2P_400Regular",
    color: "#000",
    marginBottom: 20,
    textAlign: "center",
  },
  evolutionContainer: {
    backgroundColor: "#D4C28C",
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 10,
    padding: 15,
    alignItems: "center",
    marginBottom: 15,
    width: "80%",
  },
  evolutionText: {
    fontFamily: "PressStart2P_400Regular",
    fontSize: width * 0.035,
    color: "#000",
    textAlign: "center",
    marginBottom: 8,
  },
  evolutionImage: {
    width: width * 0.35,
    height: width * 0.35,
    resizeMode: "contain",
  },
  button: {
    backgroundColor: "#FFD700",
    borderWidth: 2,
    borderColor: "#000",
    paddingVertical: width * 0.02,
    paddingHorizontal: width * 0.05,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  smallButton: {
    backgroundColor: "#FFD700",
    borderWidth: 2,
    borderColor: "#000",
    paddingVertical: width * 0.015,
    paddingHorizontal: width * 0.04,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontFamily: "PressStart2P_400Regular",
    fontSize: width * 0.03,
    color: "#000",
    textAlign: "center",
  },
  searchBar: {
    width: "80%",
    backgroundColor: "#FFF",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    fontSize: 14,
    color: "#000",
    borderWidth: 3,
    borderColor: "#000",
    fontFamily: "PressStart2P_400Regular",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 10,
  },
  contenidoTerceario: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#D4C28C",
    padding: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#000",
    width: "75%",
  },
  imagenApi: {
    width: width * 0.45,
    height: width * 0.45,
    resizeMode: "contain",
    marginBottom: 10,
  },
  pokemonText: {
    fontFamily: "PressStart2P_400Regular",
    fontSize: width * 0.03,
    color: "#000",
    textAlign: "center",
    marginBottom: 5,
  },
  imagenesEvolucion: {
    width: width * 0.4,
    height: width * 0.4,
  }
});

export default styles;