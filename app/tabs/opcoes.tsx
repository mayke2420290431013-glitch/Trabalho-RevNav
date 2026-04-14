import styles from "@/constants/styles";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from 'react-native';

export default function Tab() {
  return (
    <View style={styles.centralizado}>
      <Ionicons name="list" size={200} color="rgb(240, 159, 9))" />
      <Text style={{ fontSize: 20, fontWeight: 700 }}>Opções</Text>
    </View>
  );
}