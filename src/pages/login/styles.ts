import { Dimensions, StyleSheet } from "react-native";
import { themes } from "../../global/themes";

export const loginStyle = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  boxTop: {
    height: Dimensions.get("window").height / 3,
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 36,
  },
  boxMid: {
    height: Dimensions.get("window").height / 3,
    width: "100%",
    paddingHorizontal: 37,
  },
  boxBottom: {
    height: Dimensions.get("window").height / 3,
    width: "100%",
  },
  logo: {
    width: 80,
    height: 80,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: "bold",
    fontFamily: "Inter",
  },
  titleInput: {
    marginLeft: 5,
    marginTop: 20,
    color: themes.colors.gray,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: themes.colors.primary,
    padding: 0,
  },
  boxInput: {
    width: "100%",
    height: 40,
    borderWidth: 1,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 40,
    backgroundColor: themes.colors.lightGray,
    gap: 8,
    padding: 8,
  },
});
