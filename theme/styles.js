import { StyleSheet } from "react-native";
import COLORS from "./colors";

export default StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: COLORS.primaryDark,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.textLight,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 18,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 6,

    elevation: 5,
  },

});