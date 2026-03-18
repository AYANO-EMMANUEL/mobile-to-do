import { MaterialIcons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { Text } from "react-native";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Counter",
          headerRight: () => {
            return <MaterialIcons name="history" size={32}>;
          },
        }}
      />
    </Stack>
  );
}
