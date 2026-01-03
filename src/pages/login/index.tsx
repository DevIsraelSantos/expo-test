import React from "react";

import { Image, Text, TextInput, View } from "react-native";
import Logo from "../../assets/logo.png";
import { loginStyle } from "./styles";
import { MaterialIcons } from "@expo/vector-icons";

import { themes } from "../../global/themes";

export default function LoginPage() {
  return (
    <View style={loginStyle.container}>
      <View style={loginStyle.boxTop}>
        <Image source={Logo} style={loginStyle.logo} resizeMode="contain" />
        <Text style={loginStyle.welcomeText}>Bem vindo de volta!</Text>
      </View>
      <View style={loginStyle.boxMid}>
        <Text style={loginStyle.titleInput}>ENDEREÇO E-MAIL</Text>
        <View style={loginStyle.boxInput}>
          <TextInput style={loginStyle.textInput} value="email" />
          <MaterialIcons name="email" size={20} color={themes.colors.gray} />
        </View>
        <Text style={loginStyle.titleInput}>SENHA</Text>
        <View style={loginStyle.boxInput}>
          <TextInput style={loginStyle.textInput} />
          <MaterialIcons
            name="remove-red-eye"
            size={20}
            color={themes.colors.gray}
          />
        </View>
      </View>
      <View style={loginStyle.boxBottom}>
        <Text>Botao Entrar</Text>
      </View>
    </View>
  );
}
