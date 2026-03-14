import { StyleSheet, Text, View, PixelRatio } from "react-native";
export default function Main() {
    return (
        <View style={styles.container}></View>
            <Text style={styles.title}>Main</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    }
})