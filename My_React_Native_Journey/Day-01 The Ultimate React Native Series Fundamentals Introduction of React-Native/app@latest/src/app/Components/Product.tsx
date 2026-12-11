import { View, Text, StyleSheet } from "react-native";

function Product() {
  return (
    <View style={styles.container}>
      <Text style={styles.Name}>Wireless Headphones</Text>

      <Text style={styles.Name}>Price: ₹1,999 </Text>

      <Text style={styles.Name}>Rating: 4.5 / 5</Text>

      <Text style={styles.Name}>Availability: In Stock</Text>
    </View>
  );
}

export default Product;

const styles = StyleSheet.create({
container:{
    padding:20,
    borderWidth:2,
    borderRadius:20,
},
Name:{
    fontSize:24,
    fontWeight:"bold",
},
})