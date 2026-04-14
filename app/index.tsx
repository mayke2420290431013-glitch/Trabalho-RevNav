import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Ionicons name= "home" color="#0df137" size={100}/>
      <Text>Bem-vindo ao aplicativo!</Text>
    </View>
  );
}
