import { ShoppingListItem } from "@/components/ShoppingListItem";
import { theme } from "@/constants/Colors";
import { useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";

type ShoppingListItemType = {
  id: string;
  name: string;
  isCompleted?: boolean;
};

const initialList: ShoppingListItemType[] = [
  { id: "1", name: "Coffee" },
  { id: "2", name: "Tea" },
  { id: "3", name: "Sugar" },
];

const testData = new Array(1000).fill(null).map((item, index) => ({
  id: String(index),
  name: String(index),
}));

// console.log(testData);
export default function App() {
  const [shoppingList, setShoppingList] = useState<ShoppingListItemType[]>(
    "" ? initialList : [testData],
  );

  const [value, setValue] = useState("");

  const handleSubmit = () => {
    // if (value.trim() === "") return;
    if (value) {
      const newShoppingList = [
        { id: new Date().toISOString(), name: value },
        ...shoppingList,
      ];
      setShoppingList(newShoppingList);
      setValue("");
    }

    // setShoppingList([
    //   ...shoppingList,
    //   { id: Date.now().toString(), name: value },
    // ]);
    // setValue("");
  };

  const handleDelete = (id: string) => {
    const newShoppingList = shoppingList.filter((item) => item.id !== id);
    setShoppingList(newShoppingList);
  };

  return (
    <FlatList
      data={shoppingList}
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      stickyHeaderIndices={[0]}
      renderItem={({ item }) => {
        return (
          <ShoppingListItem
            name={item.name}
            onDelete={() => handleDelete(item.id)}
          />
        );
      }}
      ListEmptyComponent={
        <View style={styles.ListEmptyContainer}>
          <Text>Your Shopping List is empty</Text>
        </View>
      }
      ListHeaderComponent={
        <TextInput
          style={styles.textInput}
          placeholder="E.g. Coffee"
          value={value}
          onChangeText={setValue}
          keyboardType="default"
          autoCapitalize="none"
          // autoComplete="name"
          returnKeyType="done"
          onSubmitEditing={handleSubmit}
        />
      }
    >
      {/* {shoppingList.map((item) => {
        return <ShoppingListItem key={item.id} name={item.name} />;
      })} */}
    </FlatList>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
  },
  contentContainer: {
    paddingBottom: 24,
  },
  textInput: {
    borderColor: theme.colorLightGrey,
    borderWidth: 2,
    padding: 12,
    fontSize: 18,
    borderRadius: 50,
    marginHorizontal: 12,
    marginBottom: 12,
    backgroundColor: theme.colorWhite,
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
  ListEmptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 18,
  },
  itemText: {
    fontSize: 18,
    fontWeight: "200",
  },
  button: {
    backgroundColor: theme.colorBlack,
    padding: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: theme.colorWhite,
    fontWeight: "bold",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});
