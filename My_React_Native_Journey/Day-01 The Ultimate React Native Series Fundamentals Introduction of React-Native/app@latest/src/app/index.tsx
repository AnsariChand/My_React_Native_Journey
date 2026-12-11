import { Text, View, StyleSheet } from "react-native";
import Intro from "./Components/Intro";
import Product from "./Components/Product";
import Login from "./Components/Login";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome to React Native.</Text>
      <Text style={styles.description}>My mobile development Journey starts today.</Text>
      <Text style={styles.footer}>Day 01 - Learning React Native</Text>
      <Intro/>
      <Product/>
      <Login/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor:'#F2F5F9',
    padding:20,
  },
  heading:{
    fontSize:25,
    fontWeight:'bold',
    color:'#2563EB',
    textAlign:"center",
    marginBottom:15,
  },
  description:{
    fontSize:20,
    color:'#333333',
    textAlign:"center",
    marginBottom:20,
  },
  footer:{
    fontSize:14,
    color:'#777777',
  },
});
