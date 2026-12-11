import { StyleSheet, Text, View } from "react-native";
import React from "react";

const Intro = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Name: Chand Ansari</Text>
      <Text style={styles.subTitle}>Profession: Student</Text>
      <Text style={styles.footer}>Goal: React Native Developer</Text>
    </View>
  );
};

export default Intro;

const styles = StyleSheet.create({
  container: {
    gap: 1,
    borderWidth: 2,
    borderRadius:10,
    padding:10,
    margin:10,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "orange",
  },
  subTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "skyblue",
  },
  footer: {
    fontSize: 16,
    fontWeight: "500",
    color: "grey",
  },
});
