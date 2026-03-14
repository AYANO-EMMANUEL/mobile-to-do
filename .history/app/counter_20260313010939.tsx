import { useRouter } from "@/.expo/types/router";
import { Text } from "react-native";

export default function CounterScreen() {
  const router = useRouter();
  return (
    <View style={{ styles.container }}>
      <Text>counter</Text>
    </View>
  );
}
