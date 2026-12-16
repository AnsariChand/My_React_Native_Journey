import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import FirstScreen from "./Components/FirstScreen";

export default function Index() {
  return (
    <SafeAreaProvider>
      <ScrollView >
        <View style={styles.screen}>
          <FirstScreen />
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen:{
    backgroundColor:"grey",
    padding:25,
    borderWidth:1,
  }
});
