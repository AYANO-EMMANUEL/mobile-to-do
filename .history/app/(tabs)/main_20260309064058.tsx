import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { constants } from "../constants";
export default function Main() {
  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.itemText}>Coffee</Text>
        <TouchableOpacity
          onPress={() => console.log("Pressed")}
          activeOpacity={0.6}
          style={[styles.button, { marginBottom: 20 }]}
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
    alignItems: "center",
    flexDirection: "row",
  },
  itemText: {
    fontSize: 18,
    fontWeight: "200",
  },
  button: { backgroundColor: constants.colorBlack },
});
