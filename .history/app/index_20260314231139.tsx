import { ShoppingListItem } from "@/components/ShoppingListItem";
import { theme } from "@/constants/Colors";
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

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

export default function App() {
  const [shoppingList, setShoppingList] =
    useState<ShoppingListItemType[]>(initialList);

  const [value, setValue] = useState("");

  const handleSubmit = () => {
    // if (value.trim() === "") return;
    if (value) {
      const newShoppingList = [
        { id: new Date().toTimeString(), name: value },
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

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.textInput}
        placeholder="E.g. Coffee"
        value={value}
        onChangeText={setValue}
        keyboardType="default"
        autoCapitalize="none"
        returnKeyType="done"
        onSubmitEditing={() => console.log("Submitted!")}
      />
      {shoppingList.map((item) => {
        return <ShoppingListItem key={item.id} name={item.name} />;
      })}
    </View>
  );
}

});
