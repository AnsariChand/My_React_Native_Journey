import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native'
import React from 'react'

const Login = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Login</Text>

      <TextInput
      placeholder='Enter your email'
      keyboardType='email-address'style={styles.email}/>

      <TextInput
      placeholder='Enter your Password'
      secureTextEntry
      style={styles.pwd}/>
      
      <Pressable
      onPress={() => console.log('Login Pressed')}
      style={styles.btn}
      >
        <Text style={styles.btnText}>Login</Text>
      </Pressable>

      

    </View>
  )
}

export default Login

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:12,
        justifyContent:'center',
        borderWidth:1,
        borderRadius:10,
    },
    text:{
        fontSize:28,
        fontWeight:'bold'
    },
    email:{
        borderWidth:1,
        padding:12,
        marginTop:20,
        borderRadius:8,
    },
    pwd:{
        borderWidth:1,
        padding:12,
        marginTop:15,
        borderRadius:8,
    },
    btn:{
        backgroundColor:'blue',
        padding:10,
        marginTop:20,
        borderRadius:8,
    },
    btnText:{
        color:'white',
        textAlign:"center",
        fontWeight:"900",
        fontSize:20,
    }
})