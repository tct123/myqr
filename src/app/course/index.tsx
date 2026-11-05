import { Host, List, ListItem, Text } from "@expo/ui";
import { useState } from "react";
import { StyleSheet, useColorScheme } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ITEMS = [
    { id: 1, name: 'Avocado toast' },
    { id: 2, name: 'Bagel with cream cheese' },
    { id: 3, name: 'Cappuccino' },
];

export default function Index() {
    const data = [{ key: 1, message: "h" }];
    const insets = useSafeAreaInsets();
    const [selected, setSelected] = useState<string | null>(null);
    const colorScheme = useColorScheme();

    console.log(data)
    return (
        <Host style={{ flex: 1 }}>
            <List>
                {ITEMS.map(item => (
                    <ListItem key={item.id} onPress={() => setSelected(item.name)}>
                        {item.name}
                    </ListItem>
                ))}
            </List>
                  {selected != null && <Text>{`Selected: ${selected}`}</Text>}
        </Host>
    );
}

const styles = StyleSheet.create({
    text: {
        color: "white",
        fontSize: 20
    }
});
