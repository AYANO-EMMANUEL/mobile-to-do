import { useRouter } from "@/.expo/types/router";
import { Text, TouchableOpacity, View } from "react-native";

export default function CounterScreen() {
  const router = useRouter();
  return (
    <View style={{ styles.container }}>
      <TouchableOpacity>
        <Text style={{ textAlign: "center", marginBottom: 10, fontSize: }}>counter</Text>
      </TouchableOpacity>
    </View>
  );
}
