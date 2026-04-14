import { Ionicons } from "@expo/vector-icons";
import styles from "@/constants/styles";
import { View, Text, StyleSheet } from 'react-native';

export default function Tab() {
  return (
    <View style={styles.centralizado}>
      <Ionicons name="settings" size={200} color="rgb(240, 159, 9)"/>
      <Text style = {{fontSize: 20,fontWeight:700}}>Configurações</Text>
    </View>
  );
}
