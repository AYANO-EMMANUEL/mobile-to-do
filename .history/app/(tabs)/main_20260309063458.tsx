import { TouchableOpacity } from "react-native";
import { 
  StyleSheet, Text, View, TouchableOpacity } fro"react-native";
export default function Main() {
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.itemText}>Coffee</Text>
        <TouchableOpacity
          onPress={() => console.log("Pressed")}
          style={{ marginBottom: 20 }}
        >
          <Text>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
  itemContainer: {
    borderBottomWidth: 1,
    borderBottomColor: "#1a759f",
    paddingHorizontal: 8,
    paddingVertical: 16,
    justifyContent: "space-between",
    flexDirection: "row",
  },
  itemText: {
    fontSize: 18,
    fontWeight: "200",
  },
});
