import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    elevation: 3, // sombra Android
  },

  primaryContainer: {
    backgroundColor: "#22c55e",
  },

  label: {
    fontSize: 10,
    fontWeight: "500",
    textAlign: "center",
    color: "#050505",
  },

  primaryLabel: {
    color: "#ffffff",
  },
});
