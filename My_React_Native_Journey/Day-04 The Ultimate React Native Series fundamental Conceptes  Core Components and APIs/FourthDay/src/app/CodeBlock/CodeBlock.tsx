import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

import CodeHighlighter from "react-native-code-highlighter";

import { atomOneDarkReasonable } from "react-syntax-highlighter/dist/esm/styles/hljs";

import * as Clipboard from "expo-clipboard";

const code = `import { View, Text } from 'react-native';

function App() {
  return (
    <View>
      <Text>Hello Student!</Text>
      <Text>Welcome to React Native.</Text>
    </View>
  );
}
  export default App;`;

export default function CodeBlock() {
  const copyCode = async () => {
    await Clipboard.setStringAsync(code);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.language}>{"</>"} JavaScript</Text>

        <Pressable onPress={copyCode}>
          <Text style={styles.copy}>Copy</Text>
        </Pressable>
      </View>

      {/* Code */}
      <CodeHighlighter
        hljsStyle={atomOneDarkReasonable}
        language="javascript"
        textStyle={styles.codeText}
        scrollViewProps={{
          contentContainerStyle: styles.codeContent,
        }}
      >
        {code}
      </CodeHighlighter>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#303030",
    borderRadius: 20,
    overflow:"hidden",
    margin: 16,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },

  language: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  copy: {
    color: "#61DAFB",
    fontSize: 14,
  },

  codeContent: {
    padding: 16,
    minWidth:"100%",
    backgroundColor:"#282c34"
  },

  codeText: {
    fontSize: 14,
    lineHeight: 25,
  },
});
