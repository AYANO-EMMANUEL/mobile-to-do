import { theme } from "@/constants/Colors";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function Main() {
  const handleDelete = () => {
    Alert.alert(
      "Are you sure you want to delete this?",
      "This cannot be undone.",
      [
        {
          text: "Yes",
          onPress: () => console.log("Deleting"),
          style: "destructive"
        },
        {
          text: "Cancel",
          onPress: () => console.log("Canceling"),
          style: "cancale"
        }
      ],
    );
  };

  return (
    <View style={styles.container}>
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
    </View>
  );
extTransform: "uppercase",
  },
});
