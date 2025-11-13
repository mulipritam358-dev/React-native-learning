import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
// import AntDesign from '@expo/vector-icons/AntDesign';
import {s} from 'react-native-size-matters'
import Entypo from '@expo/vector-icons/Entypo';
const BackButton = () => {
  return (
    <TouchableOpacity style={style.container}>
        <Entypo name="chevron-left" size={s(20)} color="black" />
        {/* <Image source={require('../assets/LeftArrow.png')} style={{height: s(30), width: s(30), padding: s(15), borderRadius: s(15), backgroundColor: '#ECF0F4'}} /> */}
    </TouchableOpacity> 
  )
}

const style = StyleSheet.create({
  container: {
    height: s(40),
    width: s(40),
    borderRadius: s(20),
    backgroundColor: '#ECF0F4',
    justifyContent: 'center',
    alignItems: 'center',
  }
})

export default BackButton