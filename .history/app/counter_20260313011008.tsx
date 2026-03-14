import { useRouter } from "@/.expo/types/router";
import { Text, View } from "react-native";

export default function CounterScreen() {
  const router = useRouter();
  return (
    <View style={{ styles.container }}>
      <TouchableOp<Text>counter</Text>
    </View>
  );
}
