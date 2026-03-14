import { Pressable, StyleSheet, Text, View } from "react-native";
export default function Main() {
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Pressable
          onPress={() => console.log("Pressed")}
          style={{ marginBottom: 20 }}
        >
          <Text>Delete</Text>
        </Pressable>
        <Text style={styles.itemText}>Coffee</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // flexDirection: "row",
    backgroundColor: "#fff",
    // alignItems: "center",
    justifyContent: "center",
  },
  itemContainer: {
    borderBottomWidth: 1,
    borderBottomColor: "#1a759f",
    paddingHorizontal: 8,
    paddingVertical: 16,
  },
  itemText: {
    fontSize: 18,
    fontWeight: "200",
  },
});
