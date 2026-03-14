import { Text, TouchableOpacity, View } from "react-native";

export function ShoppingList() {
  return (
    <View style={styles.itemContainer}>
      <Text style={styles.itemText}>Coffee</Text>
      <TouchableOpacity
        onPress={handleDelete}
        activeOpacity={0.6}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
}

