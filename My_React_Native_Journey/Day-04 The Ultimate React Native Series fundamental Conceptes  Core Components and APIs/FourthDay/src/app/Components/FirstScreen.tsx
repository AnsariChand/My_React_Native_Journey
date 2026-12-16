import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React from "react";
import CodeBlock from "../CodeBlock/CodeBlock";
import TextBlock from "../CodeBlock/TextBlock";
import ImgBlock from "../CodeBlock/ImgBlock";
import ImgBlockb from "../CodeBlock/ImgBlockb";

const FirstScreen = () => {
  return (
    <View>
      <Text>1. Understanding the Most important Core Components</Text>

      <View style={styles.ViewContainer}>
        <Text>View -- The Container</Text>
        <Text>Q.1 - What is View?</Text>
        <Text>
          Ans - View React Native ka Most fundamental container components hai.
        </Text>
        <Text>
          HTML background hai toh ise approximately HTML ke div jaisa samajh
          sakte ho.
        </Text>
        <Text>Why?</Text>
        <Text>
          Multiple elements ko group karne, layout arrange karne aur styling
          apply karne ke liye.
        </Text>
        <CodeBlock />

        <Text>Explanation:</Text>
        <Text>1. import se components import kiye.</Text>
        <Text>2. function App() ek React component hai.</Text>
        <Text>3. return batata hai screen par kya render karna hai.</Text>
        <Text>4. View ek container hai.</Text>
        <Text>5. Text screen par words display karta hai.</Text>
        <Text>6. export default App components ko export karta hai.</Text>
      </View>

      {/* ---- ----*/}

      <View style={styles.TextContainer}>
        <Text> Text -- Display information</Text>
        <Text>Q.2 What is Text?</Text>
        <Text>Screen par text display karne ke liye use hota hai.</Text>
        <Text>
          Html mein p, h1, span jaise elements hote hain. React Native mein text
          ke liye text use hota hai.
        </Text>
        <TextBlock />
        <Text>Important:</Text>
        <Text>
          React Native mein normal text ko directly View ke andar nahi likhte.
          Text ko Text component mein wrap karna hota hai.
        </Text>
      </View>

      {/* ---- ----*/}

      <View style={styles.ImageContainer}>
        <Text>Image --- Display pictures</Text>
        <Text>Q.3 - What is Image?</Text>
        <Text>Ans -Mobile Screen par images display karne ke liye.</Text>
        <Text>Example :</Text>
        <ImgBlock />
        <Text>Important points :</Text>
        <Text>source : batata hai image kahan se aayegi.</Text>
        <Text>uri : remote image ka address hai.</Text>
        <Text>width : image ki width hai.</Text>
        <Text>height : image ki height hai.</Text>
        <Text>Local image ke liye :</Text>
        <ImgBlockb />
        <Text>
          Real-life example : Instagram profile picture, product image, app
          logo.
        </Text>
      </View>

      <View style={styles.TextInputContainer}>
        <Text>TextInput --- Taking Input from Users.</Text>
        <Text>Q.4 What is TextInput?</Text>
        <Text>User se text ya information receive karne ke liye.</Text>
        <Text>Example</Text>

        <Text>Isse keyboard open karne wala input field display hoga.</Text>
        <Text>Common props :</Text>
        <Text>placeholer : Hint display karta hai</Text>
        <Text>value : Current input value</Text>
        <Text>onChangeText : Text change hone par function call</Text>
        <Text>secureTextEntry : Password hide karta hai</Text>
        <Text>keyboardType : Keyboard type control karta hai</Text>
        <Text>multiline : Multiple lines allow karta hai</Text>
        <Text>Example:</Text>
        <TextInput
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.PressableContainer}>
        <Text>Pressable --- Making elements interactive</Text>
        <Text>Q - What is Pressable ?</Text>
        <Text>User ke touch interactions ko detect karne wala components.</Text>
        <Text>Example :</Text>
        <Text>import {(Pressable, Text, Alert)} from 'react-native';</Text>
        <Pressable onPress={() => Alert.alert("Button Pressed")}>
          <Text>Click me</Text>
        </Pressable>
        <Text>Important Prop:</Text>
        <Text>onPress : User tap kare toh function execute hota hai.</Text>
        <Text>
          onLonePress : User long press kare toh function execute hota hai.
        </Text>
        <Text>disabled : Interaction disable kar sakte ho.</Text>
        <Text>
          Real-life example : Login button, Add Task button, Submit button
        </Text>
      </View>

      <View style={styles.ScrollViewContainer}>
        <Text>ScrollView --- Scrolling content</Text>
        <Text>Q - What is ScrollView ?</Text>
        <Text>
          Jab content screen se bada ho jata hai toh scrolling provide karta
          hai.
        </Text>
        <Text>Example :</Text>
        <Text>import {ScrollView, Text} from 'react-native';</Text>
        <ScrollView>
          <Text>Chapter 1</Text>
          <Text>Chapter 2</Text>
          <Text>Chapter 3</Text>
          <Text>Chapter 4</Text>
          <Text>Chapter 5</Text>
        </ScrollView>
        <Text>When to use :</Text>
        <Text>Long forms</Text>
        <Text>Settings screens</Text>
        <Text>Profile screens</Text>
        <Text>Small lists of content</Text>
        <Text>Important : ScrollView apne saare children render karta hai, chahe wo screen par visible hon ya nahi. isliye bahut badi lists ke liye flatList better hai</Text>
      </View>

      
    </View>
  );
};

export default FirstScreen;

const styles = StyleSheet.create({});
