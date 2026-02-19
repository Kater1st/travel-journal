import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import AddEntryScreen from "./src/screens/AddEntryScreen";
import EntryDetailScreen from "./src/screens/EntryDetailScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Travel Journal" }} />
        <Stack.Screen name="AddEntry" component={AddEntryScreen} options={{ title: "New Entry" }} />
        <Stack.Screen name="EntryDetail" component={EntryDetailScreen} options={{ title: "Entry Details" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
