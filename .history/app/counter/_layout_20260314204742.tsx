import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Counter",
          headerRight: () => {
            return <Text>Hello</Text>;
          },
        }}
      />
    </Stack>
  );
}
