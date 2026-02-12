import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>App.tsx</Text>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    display: "flex",
    gap: 20,
    flexDirection: "column",
  },

  heading: {
    padding: 6,
    borderRadius: 3,
    color: "black",
    fontSize: 24,
    fontWeight: 500,
  },
});
