import React from 'react';
import { StyleSheet, Text, View, Image, TouchableHighlight } from 'react-native';
import welcomeImg from '../assets/welcome.jpg'
import logo from '../assets/logo.png'

function WelcomeScreen() {
    return (
       <View style={styles.container}>
             <View style={styles.firstLayer}>
             <Image 
             source={logo}
             style={styles.logo}
             />
             <Text style={styles.logoText}>Sell What You don't need</Text>
             </View>
             <Image
             source={welcomeImg}
             style={styles.img}
              />
              <TouchableHighlight style={styles.signup}>
              <Text style={styles.text}>Signup</Text>
              </TouchableHighlight>
              <TouchableHighlight style={styles.login}>
              <Text style={styles.text}>Login</Text>
              </TouchableHighlight>
           </View>
    );
}
export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  firstLayer: {
      position: "absolute",
       zIndex: 10,
       flex: 1,
       top: 50,
  },
  logo: {
    height: 100,
    width: 100,
    left: 20,
    borderRadius: 10,
    opacity: 0.9
  },
  img: {
    width: "100%",
    height: "80%",
    flex: 8
  },
  signup: {
    flex: 1,
    backgroundColor: "tomato",
    width: "100%",
    alignItems: 'center',
    justifyContent: 'center',
  },
  login: {
    flex: 1,
    backgroundColor: "#ccc",
     width: "100%",
     alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: "white",
    fontSize: 20,
    fontWeight: 'bold'
  },
  logoText: {
     color: "white",
    fontSize: 12,
    fontWeight: 'bold'
  }
  
});

