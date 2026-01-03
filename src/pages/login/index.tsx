import React from "react";

import { Text, View } from "react-native";
import { loginStyle } from "./styles";

export default function LoginPage() {
  return (
    <View style={loginStyle.container}>
      <View style={loginStyle.boxTop}>
        <Text>Top Box</Text>
      </View>
      <View style={loginStyle.boxMid}>
        <Text>Middle Box</Text>
      </View>
      <View style={loginStyle.boxBottom}>
        <Text>Bottom Box</Text>
      </View>
    </View>
  );
}
